# Licenze delle immagini

Registro delle immagini utilizzate nel sito, con la relativa provenienza e licenza.
Ogni voce deve permettere di ricostruire l'origine del file in caso di contestazione.

---

## hero.jpg

- **File**: `assets/hero.jpg`
- **Uso nel sito**: immagine di sfondo della sezione di apertura (hero) della home page, sotto un
  overlay scuro `#1b2836` con testo bianco. Da 769px in su l'overlay è un gradiente orizzontale
  (opacità 0.94 a sinistra, 0.91 al 48%, 0.55 a destra); sotto i 768px è uniforme allo 0.92.
- **Soggetto**: portico storico di Torino (arcate in prospettiva, luce radente di fine giornata).
  Coordinate dichiarate dall'autore: 45.070312, 7.686856 — centro di Torino.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/arched-walkway-with-natural-light-at-the-end-HMH7lUSjSD4
- **Identificativo Unsplash della foto**: `HMH7lUSjSD4`
- **Autore**: Kseniia Zapiatkina — profilo: https://unsplash.com/@zapiatkina
- **Titolo/descrizione originale**: "Arched walkway with natural light at the end"
- **Data di pubblicazione su Unsplash**: 9 novembre 2025
- **Data di acquisizione**: 31 luglio 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license
- **Attribuzione richiesta**: NO. L'attribuzione non è obbligatoria (è solo gradita).
  Nessuna dicitura deve comparire sulla pagina. Se si volesse comunque citare l'autore, il testo
  consigliato da Unsplash è:
  `Foto di Kseniia Zapiatkina su Unsplash`
- **Modifiche apportate al file originale**: ridimensionamento a 1920 px di larghezza, ritaglio
  centrale al formato 16:9 (1920 × 1080 px) e ricompressione JPEG (qualità 80) con `sips` di macOS.
  Peso finale: 228.339 byte (circa 223 KB).

### Testo della Unsplash License (versione in vigore alla data di acquisizione)

Sintesi pubblicata sulla pagina https://unsplash.com/license:

> **Cosa è permesso**
> - Tutte le immagini possono essere scaricate e usate gratuitamente.
> - Per scopi commerciali e non commerciali.
> - Non è necessario chiedere alcun permesso (anche se l'attribuzione è gradita).
>
> **Cosa non è permesso**
> - Le immagini non possono essere vendute senza modifiche sostanziali.
> - Non è permesso raccogliere immagini da Unsplash per replicare un servizio analogo o concorrente.

Concessione integrale della licenza (testo originale in inglese):

> Unsplash grants you an irrevocable, nonexclusive, worldwide copyright license to download, copy,
> modify, distribute, perform, and use images from Unsplash for free, including for commercial
> purposes, without permission from or attributing the photographer or Unsplash. This license does
> not include the right to compile images from Unsplash to replicate a similar or competing service.

Traduzione operativa: l'uso come sfondo della home page di un sito di studio legale, anche a fini
promozionali dell'attività professionale, rientra pienamente nella licenza. Il file può essere
ridimensionato e ricompresso liberamente.

### Note di rischio residuo

- La licenza è concessa da Unsplash e non da un contratto diretto con l'autore: in caso di
  contestazione il riferimento probatorio è la pagina della foto sopra indicata più il testo della
  Unsplash License alla data di acquisizione. Si consiglia di conservare uno screenshot o una copia
  archiviata (es. web.archive.org) della pagina della foto.
- La fotografia ritrae un edificio storico in spazio pubblico, senza persone riconoscibili, senza
  marchi, insegne o opere d'arte contemporanee inquadrate: non emergono profili di diritto
  all'immagine di terzi né di diritto d'autore su opere architettoniche recenti.
- Unsplash può cambiare i termini della licenza in futuro, ma le licenze già concesse sono
  dichiarate irrevocabili.

---

## testata-avvocati.jpg

- **File**: `assets/testata-avvocati.jpg`
- **Uso nel sito**: immagine di sfondo della testata di pagina (`.testata-pagina.testata-avvocati`)
  della sola `avvocati.html`, sotto un overlay uniforme `#1b2836` all'opacità 0.70, con titolo e
  sottotitolo invertiti in chiaro. Nessuna altra pagina la usa.
- **Soggetto**: Galleria San Federico, Torino — arcata interna, balaustra e lanterne in ferro
  battuto. In continuità con `hero.jpg` (portico torinese). La località non è dedotta dall'immagine:
  è quella dichiarata dall'autore sulla pagina Unsplash della foto ("Galleria San Federico, Torino,
  Italia"), ed è confermata dalla targa visibile nel fotogramma originale — targa che il ritaglio
  usato nel sito esclude.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**: https://unsplash.com/photos/dJbUIGYVeTk
- **Identificativo Unsplash della foto**: `dJbUIGYVeTk`
- **Autore**: David Salamanca — profilo: https://unsplash.com/@daveslmnca
- **Titolo/descrizione originale**: "People walking on hallway during daytime"
- **Data di pubblicazione su Unsplash**: 16 giugno 2021
- **Data di acquisizione**: 1 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license. È la stessa
  licenza riportata per esteso sopra, nella voce `hero.jpg`, e alla stessa versione: le due
  acquisizioni distano un giorno.
- **Attribuzione richiesta**: NO. Nessuna dicitura deve comparire sulla pagina. Testo consigliato
  da Unsplash se si volesse comunque citare l'autore:
  `Foto di David Salamanca su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 6000 × 4000 px è stata ritagliata la
  regione 2600 × 433 px a partire dall'angolo (1700, 1250) — la fascia dell'arcata — e riscalata a
  1920 × 320 px. Comando esatto:
  `ffmpeg -i <originale> -vf "crop=2600:433:1700:1250,scale=1920:320" -q:v 4 -map_metadata -1 testata-avvocati.jpg`
  Peso finale: 57.676 byte (circa 56 KB).
- **Strumento**: `ffmpeg`, non `sips` come per `hero.jpg`. `sips` non ritaglia a coordinate
  arbitrarie, e qui il ritaglio è vincolante (vedi le note di rischio residuo).
- **Metadati**: l'originale non porta tag di orientamento EXIF (verificato con
  `sips -g orientation`), quindi non c'era alcuna rotazione da applicare ai pixel e le coordinate di
  ritaglio valgono sul buffer così com'è. Nel file finale non restano EXIF, GPS, IPTC né dati
  dell'autore. Restano, scritti dall'encoder: il segmento JFIF, un profilo ICC sRGB (3.160 byte) e
  un commento di 16 byte con il nome dell'encoder. Nessuno dei tre identifica persone o luoghi.

### Note di rischio residuo

- **Il ritaglio è parte della conformità, non una scelta estetica.** Il fotogramma originale
  contiene passanti in campo lungo, la targa "Galleria San Federico", l'insegna di un negozio
  (`& Other Stories`) e, sul fondo, l'insegna di un istituto di credito. La fascia ritagliata
  esclude tutti questi elementi: non vi compaiono persone, insegne, marchi né documenti leggibili.
  Sostituendo il ritaglio con un altro, la verifica va rifatta.
- La fotografia ritrae un edificio storico accessibile al pubblico. Non essendovi persone ritratte
  nella porzione usata, non si pone il problema del model release che riguarda invece i ritratti dei
  professionisti — voce DT-20 del registro del debito tecnico, che sta in `docs/` e **non è
  distribuito con il sito**: questo registro deve reggersi da solo, quindi il punto è ripetuto qui.
- Vale anche qui la cautela annotata per `hero.jpg`: la licenza è concessa da Unsplash e non
  dall'autore, quindi conviene conservare copia archiviata della pagina della foto.

---

## ferrante.jpg

- **File**: `assets/ritratti/ferrante.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda dell'Avv. Giulio Ferrante
  in `avvocati.html`, con `alt=""` (il nome è già nell'`<h3>` accanto). Il gradiente `.p1` resta
  sotto come fallback quando il file manca o è illeggibile.
- **Soggetto**: uomo maturo (~60 anni), capelli grigi e barba curata, completo scuro a tre pezzi con
  gilet e cravatta grigia, fazzoletto bianco nel taschino. Sfondo scuro con pannellatura.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/a-distinguished-man-in-a-suit-with-graying-hair-jSjhdXDZj_8
- **Identificativo Unsplash della foto**: `jSjhdXDZj_8`
- **Autore**: Christian Buehner — profilo: https://unsplash.com/@christianbuehner
- **Titolo/descrizione originale**: "A distinguished man in a suit with graying hair"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license. È la stessa
  licenza riportata per esteso sopra, nella voce `hero.jpg`.
- **Attribuzione richiesta**: NO. Testo consigliato da Unsplash se si volesse citare l'autore:
  `Foto di Christian Buehner su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 1200 × 1200 px è stata ritagliata la
  regione centrale 960 × 1200 px (formato 4:5), ridimensionata a 480 × 600 px (versione per la
  lightbox; la scheda mostra lo stesso file a 96 × 120 px) e ricompressa JPEG (qualità 85) con
  ImageMagick. Applicato `-auto-level` e `-unsharp` leggero. Peso finale: 49.433 byte (circa 48 KB).

### Note di rischio residuo

- **Model release assente.** La Unsplash License copre il diritto d'autore sulla fotografia, non il
  diritto all'immagine della persona ritratta. Il volto di una persona reale è associato a un
  avvocato inventato (progetto di corso), in un contesto che ne suggerisce la qualifica
  professionale: non esiste liberatoria per questo uso.
- **Stato: provvisorio.** Ritratto stock in attesa della fotografia autentica del professionista. Da
  sostituire prima della messa online. Alla sostituzione il file nuovo prende un nome diverso (es.
  `ferrante-2027.jpg`), altrimenti le cache dei browser continuano a servire il segnaposto.
- Vale la cautela comune: conservare copia archiviata della pagina della foto.

---

## levi.jpg

- **File**: `assets/ritratti/levi.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda dell'Avv. Marta Levi in
  `avvocati.html`, con `alt=""`. Il gradiente `.p2` resta sotto come fallback.
- **Soggetto**: donna matura (~55-65 anni), capelli corti sale-e-pepe mossi, occhiali rotondi a
  stanghetta sottile, blazer a quadretti blu/bianco su dolcevita giallo pallido. Sfondo grigio scuro
  uniforme.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/a-woman-in-a-suit-and-glasses-posing-for-a-picture-U12B9AzPuqg
- **Identificativo Unsplash della foto**: `U12B9AzPuqg`
- **Autore**: Abigail Boone — profilo: https://unsplash.com/@aboonefilm
- **Titolo/descrizione originale**: "a woman in a suit and glasses posing for a picture"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license
- **Attribuzione richiesta**: NO. Testo consigliato: `Foto di Abigail Boone su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 1200 × 1800 px è stata ritagliata la
  regione 1200 × 1450 px (formato 4:5 circa, centrata sul volto), ridimensionata a 480 × 580 px
  (aspect reale del ritaglio; versione per la lightbox) e ricompressa JPEG (qualità 85) con
  ImageMagick. Applicato `-auto-level` e `-unsharp` leggero. Peso finale: 85.050 byte (circa 83 KB).

### Note di rischio residuo

- **Model release assente.** Vedi la voce `ferrante.jpg`: volto reale associato a un avvocato
  inventato, nessuna liberatoria.
- **Stato: provvisorio.** Da sostituire con la fotografia autentica prima della messa online; nome
  del file nuovo diverso.
- Conservare copia archiviata della pagina della foto.

---

## bevilacqua.jpg

- **File**: `assets/ritratti/bevilacqua.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda dell'Avv. Sandro
  Bevilacqua in `avvocati.html`, con `alt=""`. Il gradiente `.p3` resta sotto come fallback.
- **Soggetto**: uomo di mezza età (~50-60 anni), capelli grigi corti, occhiali a stanghetta chiara,
  blazer blu navy su camicia bianca, orologio. Sfondo: skyline urbano sfocato all'alba/tramonto.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/a-man-sitting-in-a-chair-with-his-hand-on-his-chin-JsGZQvd_jkQ
- **Identificativo Unsplash della foto**: `JsGZQvd_jkQ`
- **Autore**: Humberto Chávez — profilo: https://unsplash.com/@betoframe
- **Titolo/descrizione originale**: "a man sitting in a chair with his hand on his chin"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license
- **Attribuzione richiesta**: NO. Testo consigliato: `Foto di Humberto Chávez su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 1200 × 1800 px è stata ritagliata la
  regione 1200 × 1470 px (formato 4:5 circa, centrata sul volto), ridimensionata a 480 × 588 px
  (aspect reale del ritaglio; versione per la lightbox) e ricompressa JPEG (qualità 85) con
  ImageMagick. Applicato `-auto-level` e `-unsharp` leggero. Peso finale: 33.682 byte (circa 33 KB).

### Note di rischio residuo

- **Model release assente.** Vedi la voce `ferrante.jpg`.
- **Stato: provvisorio.** Da sostituire prima della messa online; nome del file nuovo diverso.
- Conservare copia archiviata della pagina della foto.

---

## donati.jpg

- **File**: `assets/ritratti/donati.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda dell'Avv. Chiara Donati
  in `avvocati.html`, con `alt=""`. Il gradiente `.p4` resta sotto come fallback.
- **Soggetto**: donna (~30-40 anni), capelli biondi alla spalla, blazer nero con revers satinati
  (senza camicia sotto), braccia incrociate. Sfondo grigio scuro da studio uniforme.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/woman-in-black-blazer-standing-6fAlS0h9vU8
- **Identificativo Unsplash della foto**: `6fAlS0h9vU8`
- **Autore**: Olga Zhuravleva — profilo: https://unsplash.com/@zabegina
- **Titolo/descrizione originale**: "woman in black blazer standing"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license
- **Attribuzione richiesta**: NO. Testo consigliato: `Foto di Olga Zhuravleva su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 1200 × 1600 px è stata ritagliata la
  regione 1200 × 1450 px (formato 4:5 circa, centrata sul volto), ridimensionata a 480 × 580 px
  (aspect reale del ritaglio; versione per la lightbox) e ricompressa JPEG (qualità 85) con
  ImageMagick. Applicato `-auto-level` e `-unsharp` leggero. Peso finale: 26.852 byte (circa 26 KB).

### Note di rischio residuo

- **Model release assente.** Vedi la voce `ferrante.jpg`.
- **Stato: provvisorio.** Da sostituire prima della messa online; nome del file nuovo diverso.
- Conservare copia archiviata della pagina della foto.

---

## alberti.jpg

- **File**: `assets/ritratti/alberti.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda dell'Avv. Pietro Alberti
  in `avvocati.html`, con `alt=""`. Il gradiente `.p5` resta sotto come fallback.
- **Soggetto**: uomo (~30 anni), capelli corti scuri e barba corta, giacca nera su camicia chiara
  sbottonata al collo, fazzoletto nero nel taschino. Sfondo: colonnato in cemento all'aperto, sfocato.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/man-in-black-suit-jacket-leaning-on-gray-concrete-wall-during-daytime-aAN9ocBHbyo
- **Identificativo Unsplash della foto**: `aAN9ocBHbyo`
- **Autore**: Fortune Vieyra — profilo: https://unsplash.com/@fortunevieyra
- **Titolo/descrizione originale**: "man in black suit jacket leaning on gray concrete wall during
  daytime"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license
- **Attribuzione richiesta**: NO. Testo consigliato: `Foto di Fortune Vieyra su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 1200 × 1800 px è stata ritagliata la
  regione 1200 × 1470 px (formato 4:5 circa, centrata sul volto), ridimensionata a 480 × 588 px
  (aspect reale del ritaglio; versione per la lightbox) e ricompressa JPEG (qualità 85) con
  ImageMagick. Applicato `-auto-level` e `-unsharp` leggero. Peso finale: 55.043 byte (circa 54 KB).

### Note di rischio residuo

- **Model release assente.** Vedi la voce `ferrante.jpg`.
- **Stato: provvisorio.** Da sostituire prima della messa online; nome del file nuovo diverso.
- Conservare copia archiviata della pagina della foto.

---

## rinaldi.jpg

- **File**: `assets/ritratti/rinaldi.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda demo dell'Avv. Elena Rinaldi
  in `avvocati.html`, con `alt=""`. Il gradiente `.p7` resta sotto come fallback.
- **Soggetto originale**: donna in blazer nero e top scuro.
- **Fonte**: Unsplash; **URL**: https://unsplash.com/photos/xoHpqpM7rLE; **ID**: `xoHpqpM7rLE`
- **Autore**: Shoham Avisrur
- **Titolo originale**: "A woman in a black blazer and dark top."
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License gratuita (https://unsplash.com/license), pagina gratuita e non Unsplash+.
  Attribuzione non richiesta; testo consigliato: `Foto di Shoham Avisrur su Unsplash`.
- **Trasformazione**: originale 4000×5333 px; ridimensionamento, ritaglio centrale 4:5, output
  480×600 px, metadati rimossi e JPEG qualità 85 con ImageMagick. Peso: 20.843 byte.

### Note di rischio residuo

- **Model release assente**: il volto è associato a un professionista fittizio; la licenza copre il
  copyright della foto, non il diritto all'immagine.
- **Stato: provvisorio**: sostituire con una fotografia autentica prima della messa online e usare
  un nome file diverso per evitare cache del segnaposto.

---

## marini.jpg

- **File**: `assets/ritratti/marini.jpg`
- **Uso nel sito**: immagine 96×120 px (servita a 192×240 px) nella scheda demo dell'Avv. Luca Marini
  in `avvocati.html`, con `alt=""`. Il gradiente `.p8` resta sotto come fallback.
- **Soggetto originale**: dipinto di Vincent van Gogh in una galleria; non è una fotografia di un
  professionista reale.
- **Fonte**: Unsplash; **URL**: https://unsplash.com/photos/uDOWXL_Jhqg; **ID**: `uDOWXL_Jhqg`
- **Autore**: tabitha turner
- **Titolo originale**: "man in brown suit painting"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License gratuita (https://unsplash.com/license), pagina gratuita e non Unsplash+.
  Attribuzione non richiesta; testo consigliato: `Foto di tabitha turner su Unsplash`.
- **Trasformazione**: originale 2500×3329 px; ridimensionamento, ritaglio centrale 4:5, output
  480×600 px, metadati rimossi e JPEG qualità 85 con ImageMagick. Peso: 77.226 byte.

### Note di rischio residuo

- **Model release non applicabile al file usato**: il ritaglio non associa una persona reale a un
  professionista fittizio; il soggetto è comunque un'opera esposta in uno spazio reale.
- **Stato: provvisorio**: sostituire con una fotografia autentica o un segnaposto astratto prima
  della messa online e usare un nome file diverso.

---

## conti.jpg

- **File**: `assets/ritratti/conti.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda demo dell'Avv. Sara Conti
  in `avvocati.html`, con `alt=""`. Il gradiente `.p9` resta sotto come fallback.
- **Soggetto originale**: donna in blazer chiaro in posa.
- **Fonte**: Unsplash; **URL**: https://unsplash.com/photos/RkAvgMSdYSM; **ID**: `RkAvgMSdYSM`
- **Autore**: maks_d
- **Titolo originale**: "A woman in a blazer poses in a stylish shot."
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License gratuita (https://unsplash.com/license), pagina gratuita e non Unsplash+.
  Attribuzione non richiesta; testo consigliato: `Foto di maks_d su Unsplash`.
- **Trasformazione**: originale 3938×5450 px; ridimensionamento, ritaglio centrale 4:5, output
  480×600 px, metadati rimossi e JPEG qualità 85 con ImageMagick. Peso: 42.820 byte.

### Note di rischio residuo

- **Model release assente**: il volto è associato a un professionista fittizio; la licenza copre il
  copyright della foto, non il diritto all'immagine.
- **Stato: provvisorio**: sostituire con una fotografia autentica prima della messa online e usare
  un nome file diverso.

---

## greco.jpg

- **File**: `assets/ritratti/greco.jpg`
- **Uso nel sito**: immagine 96×120 px (servita a 192×240 px) nella scheda demo dell'Avv. Matteo Greco,
  con `alt=""`. Il gradiente `.p10` resta sotto come fallback.
- **Soggetto originale**: persone in un'area alberata, con un uomo che fotografa un ciliegio; non è
  una fotografia di un professionista reale.
- **Fonte**: Unsplash; **URL**: https://unsplash.com/photos/g0sep7WamhU; **ID**: `g0sep7WamhU`
- **Autore**: xiaoyu xie
- **Titolo originale**: "a man taking a picture of a cherry blossom tree"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License gratuita (https://unsplash.com/license), pagina gratuita e non Unsplash+.
  Attribuzione non richiesta; testo consigliato: `Foto di xiaoyu xie su Unsplash`.
- **Trasformazione**: originale 3712×5568 px; ridimensionamento, ritaglio centrale 4:5, output
  480×600 px, metadati rimossi e JPEG qualità 85 con ImageMagick. Peso: 97.398 byte.

### Note di rischio residuo

- **Model release assente per le persone visibili**: la licenza copre il copyright, non il diritto
  all'immagine; il ritaglio è comunque associato a un professionista fittizio.
- **Stato: provvisorio**: sostituire con una fotografia autentica prima della messa online e usare
  un nome file diverso.

---

## valenti.jpg

- **File**: `assets/ritratti/valenti.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda demo dell'Avv. Irene Valenti,
  con `alt=""`. Il gradiente `.p11` resta sotto come fallback.
- **Soggetto originale**: giovane donna con capelli scuri che sorride.
- **Fonte**: Unsplash; **URL**: https://unsplash.com/photos/WoGLaHIVoVA; **ID**: `WoGLaHIVoVA`
- **Autore**: Jadon Johnson
- **Titolo originale**: "A young woman with dark hair smiles broadly."
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License gratuita (https://unsplash.com/license), pagina gratuita e non Unsplash+.
  Attribuzione non richiesta; testo consigliato: `Foto di Jadon Johnson su Unsplash`.
- **Trasformazione**: originale 3888×5184 px; ridimensionamento, ritaglio centrale 4:5, output
  480×600 px, metadati rimossi e JPEG qualità 85 con ImageMagick. Peso: 29.046 byte.

### Note di rischio residuo

- **Model release assente**: il volto è associato a un professionista fittizio; la licenza copre il
  copyright della foto, non il diritto all'immagine.
- **Stato: provvisorio**: sostituire con una fotografia autentica prima della messa online e usare
  un nome file diverso.

---

## kovac.jpg

- **File**: `assets/ritratti/kovac.jpg`
- **Uso nel sito**: ritratto 96×120 px (servito a 192×240 px) nella scheda dell'Avv. Nadia Kovac in
  `avvocati.html`, con `alt=""`. Il gradiente `.p6` resta sotto come fallback.
- **Soggetto**: donna (~30 anni), capelli scuri raccolti, blazer nero su top bianco, orologio con
  cinturino nero. Sfondo: muro di mattoni sfocato con finestra.
- **Fonte**: Unsplash
- **URL della pagina originale dell'immagine**:
  https://unsplash.com/photos/woman-in-black-blazer-smiling-RIt88XBR3G0
- **Identificativo Unsplash della foto**: `RIt88XBR3G0`
- **Autore**: Annika Palmari — profilo: https://unsplash.com/@palmariannika
- **Titolo/descrizione originale**: "woman in black blazer smiling"
- **Data di acquisizione**: 2 agosto 2026
- **Licenza**: Unsplash License — testo integrale: https://unsplash.com/license
- **Attribuzione richiesta**: NO. Testo consigliato: `Foto di Annika Palmari su Unsplash`
- **Modifiche apportate al file originale**: dall'originale 1200 × 1680 px è stata ritagliata la
  regione 1200 × 1470 px (formato 4:5 circa, centrata sul volto), ridimensionata a 480 × 588 px
  (aspect reale del ritaglio; versione per la lightbox) e ricompressa JPEG (qualità 85) con
  ImageMagick. Applicato `-auto-level` e `-unsharp` leggero. Peso finale: 37.890 byte (circa 37 KB).

### Note di rischio residuo

- **Model release assente.** Vedi la voce `ferrante.jpg`.
- **Stato: provvisorio.** Da sostituire prima della messa online; nome del file nuovo diverso.
- Conservare copia archiviata della pagina della foto.
