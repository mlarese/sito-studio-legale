# Mappa del progetto — Studio Legale Ferrante & Associati

## A cosa serve il progetto

Sito di presentazione di uno studio legale con due sedi (Torino, Milano). Presenta lo studio, gli avvocati, le aree di attività e le news, e raccoglie richieste di primo colloquio con un modulo (`contatti.html:47-67`).

Non è un'applicazione: non ha area riservata, non salva dati, non chiama nessun server. Dichiarato in `README.md:5` («Nessuna dipendenza, si apre `index.html` con doppio click») e confermato da `script.js`, che non contiene chiamate di rete.

## I file

| File | Righe | Contenuto |
|---|---|---|
| `index.html` | 132 | Home: apertura, tre aree di attività, numeri dello studio, tre news |
| `studio.html` | 98 | Presentazione dello studio e modo di lavorare |
| `avvocati.html` | 135 | Sei schede di professionisti |
| `aree.html` | 111 | Sei aree di attività |
| `diritto-del-lavoro.html` | 100 | Scheda dell'area, con referente e costo del primo colloquio |
| `diritto-di-famiglia.html` | 100 | Scheda dell'area |
| `diritto-societario.html` | 100 | Scheda dell'area |
| `news.html` | 106 | Cinque notizie con data, titolo e sommario |
| `articolo-licenziamenti.html` | 95 | Testo di una notizia |
| `contatti.html` | 115 | Modulo di richiesta e recapiti delle due sedi |
| `style.css` | 162 | Foglio di stile unico, richiamato da tutte le pagine |
| `script.js` | 33 | Controllo del modulo e una funzione `apriSede()` |
| `README.md` | 5 | Tre righe di descrizione |

## Le sezioni della pagina

Tutte le pagine hanno la stessa struttura:

```
.fascia-alta      sedi, telefono, email                      riga 11-16 in ogni file
header            stemma e menu di sei voci                  riga 18-35 in ogni file
.testata-pagina   titolo della pagina (in home: .apertura)   riga 37-43
section           contenuto della pagina
footer            dati dello studio, due sedi, collegamenti  ultimo blocco di ogni file
```

Solo `index.html` ha `.apertura` con titolo, promessa e bottone (`index.html:37-43`), la fascia dei numeri (`index.html:67-77`) e l'elenco delle ultime news (`index.html:79-98`).

## I dati scritti dentro il codice

| Dato | Quanti | Dove |
|---|---|---|
| Aree di attività | 6 | `aree.html:46-75`; tre ripetute in `index.html:48-62` |
| Avvocati | 6 | `avvocati.html:46-99` |
| News | 5 | `news.html:46-70`; tre ripetute in `index.html:82-96` |
| Sedi | 2 | `contatti.html:70-77` e nel footer di ogni pagina |
| Numeri dello studio | 4 | `index.html:70-75` (1994, 11, 2, 6) |
| Referente e costo del colloquio | 1 per scheda | `diritto-del-lavoro.html:59-64` e nelle altre due schede |
| Voci del menu | 6 | `header` di ogni pagina |
| Voci del menù a tendina del modulo | 6 | `contatti.html:55-62` |

## I comportamenti attivi

| Comportamento | Dove | Cosa fa |
|---|---|---|
| Controllo del modulo | `script.js:3-24` | Blocca l'invio, controlla che nome ed email non siano vuoti, scrive un messaggio in `#c-esito` |
| `apriSede(citta)` | `script.js:26-33` | Porta a `contatti.html`. Non è chiamata da nessun file |

Il modulo non invia niente: dopo il controllo scrive solo il testo «Richiesta inviata…» (`script.js:22`).

## Le dipendenze esterne

Nessuna. Non ci sono `<script src>` o `<link>` verso indirizzi esterni: l'unico script è `script.js` e l'unico foglio di stile è `style.css`. Non ci sono file di configurazione di pacchetti (`package.json` non c'è).

Non ci sono immagini: i ritratti degli avvocati sono riquadri colorati dal CSS (`avvocati.html:47` con la classe `ritratto p1`).

---

# Difetti trovati

| # | Difetto | Dove |
|---|---|---|
| 1 | Testa (fascia alta, stemma, menu) e piede copiati identici in dieci file: una modifica al menu va rifatta dieci volte | righe 11-35 e footer di tutti i `.html` |
| 2 | La voce di menu attiva è scritta a mano pagina per pagina con la classe `attiva` | `index.html:26`, `studio.html:27`, `avvocati.html:28`, `aree.html:29`, `news.html:30`, `contatti.html:31` |
| 3 | Otto pagine collegate non esistono: `contrattualistica.html`, `successioni.html`, `crisi-impresa.html`, `privacy.html`, `articolo-affidamento.html`, `articolo-societa.html`, `articolo-previdenza.html`, `articolo-crisi.html` | `aree.html:64,69,74`; `news.html:53,58,63,68`; `index.html:89,94`; `privacy.html` richiamata dal footer di tutte e dieci le pagine |
| 4 | Il telefono di Torino è scritto in due formati: `011 5566778` e `011 55 66 778` | `index.html:14` contro `contatti.html:14` e `contatti.html:72` |
| 5 | Home e pagina degli avvocati dichiarano undici professionisti, ma le schede sono sei | `index.html:40`, `index.html:72`, `avvocati.html:40` contro `avvocati.html:46-99` |
| 6 | `apriSede()` non è richiamata da nessuna parte e i suoi due rami fanno la stessa cosa | `script.js:26-33` |
| 7 | Nessuna regola per gli schermi piccoli: `style.css` non contiene nessun `@media`, il sito resta a larghezza fissa sul telefono | `style.css` (162 righe, zero `@media`) |
| 8 | Il modulo non controlla la forma dell'email e il campo è `type="text"` | `contatti.html:51`, `script.js:17-20` |
| 9 | Il modulo dichiara «Richiesta inviata» senza inviare niente | `script.js:22` |
| 10 | Telefono, email e indirizzi delle due sedi sono ripetuti nel footer di tutte e dieci le pagine | footer di ogni `.html` |
| 11 | Aree, avvocati e news sono scritti dentro le pagine, e i primi tre elementi di aree e news sono duplicati nella home | `index.html:48-62` contro `aree.html:46-75`; `index.html:82-96` contro `news.html:46-70` |
| 12 | Il codice usa `var` e `onsubmit`, e assegna testo con `innerHTML` dove basta il testo | `script.js:1-24` |
