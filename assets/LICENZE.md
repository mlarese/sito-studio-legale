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
