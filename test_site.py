#!/usr/bin/env python3
"""Controlli senza dipendenze per il sito statico."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parent
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
LOCAL_SCHEMES = {"http", "https", "ftp", "ws", "wss", "mailto", "tel", "javascript", "data"}


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=False)
        self.path = path
        self.stack = []
        self.ids = {}
        self.resources = []
        self.labels = set()
        self.controls = []
        self.described_by = []
        self.images = []
        self.main = []
        self.h1 = []
        self.aria_current = []
        self.skip_links = []
        self.lang = None
        self.has_doctype = False
        self.errors = []

    def line(self):
        return self.getpos()[0]

    def handle_decl(self, decl):
        if decl.lower() == "doctype html":
            self.has_doctype = True

    def handle_starttag(self, tag, attrs):
        line = self.line()
        pairs = [name for name, _ in attrs]
        if len(pairs) != len(set(pairs)):
            self.errors.append((line, f"attributi duplicati su <{tag}>"))
        values = dict(attrs)
        if tag not in VOID:
            self.stack.append((tag, line))

        if tag == "html":
            self.lang = values.get("lang")
        if "id" in values:
            if values["id"] in self.ids:
                self.errors.append((line, f"id duplicato: {values['id']}"))
            self.ids[values["id"]] = line
        if tag == "main":
            self.main.append((line, values))
        if tag == "h1":
            self.h1.append(line)
        if tag == "img":
            self.images.append((line, values))
        if tag in {"input", "select", "textarea"} and values.get("type") != "hidden":
            self.controls.append((line, values))
        if tag == "label" and "for" in values:
            self.labels.add(values["for"])
        if "aria-describedby" in values:
            for target in values["aria-describedby"].split():
                self.described_by.append((line, target))
        if "aria-current" in values:
            self.aria_current.append((line, values["aria-current"]))
        if tag == "a" and values.get("href") == "#contenuto" and "salta-al-contenuto" in values.get("class", "").split():
            self.skip_links.append(line)
        for attr in ("href", "src"):
            if attr in values:
                self.resources.append((line, attr, values[attr]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack:
            self.stack.pop()

    def handle_endtag(self, tag):
        line = self.line()
        if not self.stack:
            self.errors.append((line, f"chiusura senza apertura: </{tag}>"))
        elif self.stack[-1][0] != tag:
            self.errors.append((line, f"chiusura inattesa: </{tag}> (atteso </{self.stack[-1][0]}>)"))
        else:
            self.stack.pop()


def local_target(source, value):
    parsed = urlsplit(value)
    if parsed.scheme.lower() in LOCAL_SCHEMES or value.startswith("//"):
        return None, parsed.fragment
    path = unquote(parsed.path)
    if not path:
        return source, parsed.fragment
    target = (source.parent / path).resolve()
    try:
        target.relative_to(ROOT)
    except ValueError:
        return target, parsed.fragment
    return target, parsed.fragment


def check():
    failures = []
    pages = sorted(ROOT.glob("*.html"))
    documents = {}

    if not pages:
        failures.append(".:1: nessun documento HTML da verificare")

    def fail(path, line, message):
        failures.append(f"{path.relative_to(ROOT)}:{line}: {message}")

    for path in pages:
        parser = Document(path)
        try:
            parser.feed(path.read_text(encoding="utf-8"))
            parser.close()
        except Exception as exc:
            fail(path, 1, f"HTML non leggibile: {exc}")
            continue
        documents[path.resolve()] = parser
        for line, message in parser.errors:
            fail(path, line, message)
        if parser.stack:
            tag, line = parser.stack[-1]
            fail(path, line, f"tag non chiuso: <{tag}>")
        if not parser.has_doctype:
            fail(path, 1, "doctype HTML mancante")
        if parser.lang != "it":
            fail(path, 1, 'l\'elemento html deve avere lang="it"')
        if len(parser.main) != 1:
            fail(path, parser.main[0][0] if parser.main else 1, "serve un solo elemento main")
        elif parser.main[0][1].get("id") != "contenuto" or parser.main[0][1].get("tabindex") != "-1":
            fail(path, parser.main[0][0], 'main deve avere id="contenuto" e tabindex="-1"')
        if len(parser.h1) != 1:
            fail(path, parser.h1[0] if parser.h1 else 1, "serve un solo h1")
        if len(parser.skip_links) != 1:
            fail(path, parser.skip_links[0] if parser.skip_links else 1, "serve un solo link di salto a #contenuto")
        if len(parser.aria_current) != 1:
            fail(path, parser.aria_current[0][0] if parser.aria_current else 1, "serve un solo aria-current")
        for line, value in parser.aria_current:
            if value not in {"page", "true"}:
                fail(path, line, f"aria-current non valido: {value}")
        for line, values in parser.images:
            if "alt" not in values:
                fail(path, line, "immagine senza attributo alt")
        for line, values in parser.controls:
            if "id" not in values:
                fail(path, line, "controllo del modulo senza id")
            elif values["id"] not in parser.labels:
                fail(path, line, f"controllo senza label: {values['id']}")
        for line, target in parser.described_by:
            if target not in parser.ids:
                fail(path, line, f"aria-describedby punta a id assente: {target}")

    inbound = {path: [] for path in documents}
    for source, parser in documents.items():
        for line, attr, value in parser.resources:
            target, fragment = local_target(source, value)
            if target is None:
                continue
            try:
                target.relative_to(ROOT)
            except ValueError:
                fail(source, line, f"riferimento fuori dalla root: {value}")
                continue
            if not target.is_file():
                fail(source, line, f"{attr} mancante o non è un file: {value}")
                continue
            if target.suffix.lower() == ".html":
                inbound.setdefault(target, []).append(source)
                if fragment and target in documents and fragment not in documents[target].ids:
                    fail(source, line, f"ancora assente in {target.name}: #{fragment}")

    css = ROOT / "style.css"
    if not css.is_file():
        fail(css, 1, "foglio di stile mancante o non è un file")
        css_text = ""
    else:
        try:
            css_text = css.read_text(encoding="utf-8")
        except OSError as exc:
            fail(css, 1, f"foglio di stile non leggibile: {exc}")
            css_text = ""
    for match in re.finditer(r"url\(\s*(['\"]?)([^'\")]+)\1\s*\)", css_text):
        value = match.group(2).strip()
        if urlsplit(value).scheme.lower() in LOCAL_SCHEMES or value.startswith("//") or value.startswith("#"):
            continue
        target = (css.parent / unquote(urlsplit(value).path)).resolve()
        try:
            target.relative_to(ROOT)
        except ValueError:
            fail(css, css_text[:match.start()].count("\n") + 1, f"url() fuori dalla root: {value}")
            continue
        if not target.is_file():
            line = css_text[:match.start()].count("\n") + 1
            fail(css, line, f"url() mancante o non è un file: {value}")

    for path, sources in inbound.items():
        if not sources:
            fail(path, 1, "pagina orfana: nessun link interno la raggiunge")

    if failures:
        for message in failures:
            print(f"ERRORE {message}", file=sys.stderr)
        return 1
    print(f"OK: verificati {len(pages)} documenti HTML, link locali, asset, struttura e accessibilità")
    return 0


if __name__ == "__main__":
    raise SystemExit(check())
