/* Unico file di script del sito, caricato da tutte e undici le pagine: ogni
   aggancio sta dentro una guardia di esistenza, perche' il modulo di contatto
   esiste solo su contatti.html.

   Il modulo non ha un backend e non puo' averne uno: l'invio avviene aprendo il
   programma di posta dell'utente con un messaggio precompilato (mailto:). Da
   qui discendono tre vincoli che non vanno "corretti" in seguito:
   1. non e' possibile sapere da JavaScript se il programma di posta si sia
      davvero aperto: nessun evento, nessun errore, nessuna promessa. Quindi il
      messaggio a schermo dice cosa e' stato TENTATO, mai "richiesta inviata";
   2. per la stessa ragione il modulo non va svuotato dopo il tentativo: se il
      programma di posta non parte, azzerare i campi distruggerebbe il testo
      scritto dall'utente;
   3. l'URL ha un limite di fatto (troncamento silenzioso su alcuni client): si
      misura prima di navigare e non si taglia mai il testo dell'utente. */

var DESTINATARIO = "segreteria@ferranteassociati.it";
var TELEFONO = "011 55 66 778";

/* Nessun limite nello standard, ma la catena browser - sistema operativo -
   client di posta ne impone uno: oltre i ~2000 caratteri Outlook tronca in
   silenzio e i vecchi handler falliscono. 1800 e' la soglia prudente.

   ATTENZIONE: il maxlength="900" della textarea NON garantisce di restare
   sotto la soglia, come si era scritto qui. Ogni carattere accentato diventa
   sei caratteri una volta codificato (%C3%A8), quindi 900 caratteri di prosa
   normale danno un URL di circa 1310, ma un testo fitto di accenti supera i
   1800 gia' intorno ai 230 caratteri. Il controllo sotto misura l'URL vero e
   si ferma: mai troncare il testo dell'utente. Resta il fatto che il campo
   promette 900 caratteri e in casi estremi ne accetta molti meno: un contatore
   basato sulla lunghezza reale dell'URL e' annotato fra il lavoro rinviato. */
var LIMITE_URL = 1800;

/* Finestra durante la quale un secondo invio viene ignorato: serve contro il
   doppio clic, non a chiudere il modulo. Scaduta, si puo' ritentare, perche' un
   ritentativo e' proprio cio' che serve quando il client non si e' aperto. */
var ATTESA_REINVIO = 2000;

var CAMPI = ["c-nome", "c-mail", "c-tel", "c-area", "c-testo", "c-privacy"];

var modulo = document.getElementById("modulo-contatti");

function valorePulito(id) {
  var campo = document.getElementById(id);
  if (campo == null) {
    return "";
  }
  return campo.value.trim();
}

/* Volutamente permissiva: rifiuta i casi impossibili (niente chiocciola, spazi,
   niente punto nel dominio, "x") e non tenta la regex "RFC completa", che
   rifiuta indirizzi legittimi. Restano validi il plus-addressing, l'apostrofo e
   i domini nuovi come .avvocato.
   La forma precedente lasciava passare a@b..it, a@b.it.. e a@-.--: ogni
   etichetta del dominio deve ora cominciare e finire per alfanumerico, e i
   punti doppi sono esclusi a parte. Non e' pignoleria: con noValidate attivo
   questo e' l'unico filtro fra l'utente e un recapito su cui non risponderemo
   mai. */
function emailPlausibile(valore) {
  if (/\.\./.test(valore)) {
    return false;
  }
  var etichetta = "[a-zA-Z0-9]([a-zA-Z0-9\\-]*[a-zA-Z0-9])?";
  var forma = new RegExp("^[^\\s@.][^\\s@]*@" + etichetta + "(\\." + etichetta + ")*\\.[a-zA-Z]{2,}$");
  return forma.test(valore);
}

/* Il telefono e' facoltativo: se compilato deve pero' contenere almeno sei
   cifre e nessun carattere estraneo alla notazione telefonica. */
function telefonoPlausibile(valore) {
  if (/[^0-9\s.\-+()\/]/.test(valore)) {
    return false;
  }
  return valore.replace(/[^0-9]/g, "").length >= 6;
}

function pulisciStati() {
  var i;
  var campo;
  for (i = 0; i < CAMPI.length; i++) {
    campo = document.getElementById(CAMPI[i]);
    if (campo != null) {
      /* "false" esplicito e non removeAttribute: alcuni lettori di schermo
         conservano lo stato precedente se l'attributo sparisce. */
      campo.setAttribute("aria-invalid", "false");
      campo.removeAttribute("aria-describedby");
    }
  }
}

/* textContent e non innerHTML: il testo e' costante e non deve essere
   interpretato come marcatura. Nelle stringhe di questo file si scrivono i
   caratteri accentati veri, non le entita' HTML, che finirebbero a schermo
   lettera per lettera.

   Lo svuotamento serve a far riannunciare lo stesso messaggio quando l'utente
   ripete l'errore identico, ma va fatto in un ciclo separato: svuotare e
   riempire di seguito produce una sola variazione nell'albero di
   accessibilita' e non riannuncia nulla. Da qui il rinvio. */
function mostraEsito(testo, classe) {
  var esito = document.getElementById("c-esito");
  if (esito == null) {
    return;
  }
  esito.className = classe;
  esito.textContent = "";
  window.setTimeout(function () {
    esito.textContent = testo;
  }, 30);
}

/* aria-describedby lega il campo al messaggio: senza, chi torna sul campo con
   il lettore di schermo sente solo l'etichetta e non ha piu' modo di sapere
   che cosa fosse sbagliato. Va messo solo sul campo segnalato e tolto dagli
   altri, altrimenti ogni campo si porterebbe dietro l'errore di un altro. */
function segnalaErrore(id, messaggio) {
  var campo = document.getElementById(id);
  if (campo != null) {
    campo.setAttribute("aria-invalid", "true");
    campo.setAttribute("aria-describedby", "c-esito");
    campo.focus();
  }
  mostraEsito(messaggio, "esito-errore");
}

function componiCorpo(nome, mail, tel, area, testo) {
  var righe = [];
  righe.push("Nome e cognome: " + nome);
  righe.push("Email: " + mail);
  righe.push("Telefono: " + (tel == "" ? "non indicato" : tel));
  righe.push("Area di interesse: " + area);
  righe.push("");
  righe.push("Descrizione della questione:");
  /* Il testo della textarea porta i propri "a capo", che sono \n: uniti sotto
     con \r\n resterebbero misti, ed e' proprio il caso che collassa le righe
     nei client Windows — applicato al campo piu' lungo dei cinque. */
  righe.push(testo.replace(/\r\n|\r|\n/g, "\r\n"));
  righe.push("");
  righe.push("Inviato dal modulo di contatto di ferranteassociati.it.");
  /* \r\n e non \n: alcuni client Windows collassano le righe separate dal solo
     avanzamento di riga. */
  return righe.join("\r\n");
}

/* encodeURIComponent e non encodeURI: quest'ultimo lascia passare & ? = # +,
   e il primo & scritto dall'utente troncherebbe il corpo del messaggio.
   L'indirizzo del destinatario invece non va codificato: la chiocciola e i due
   punti dello schema devono restare letterali. */
function componiMailto(nome, mail, tel, area, testo) {
  var oggetto = "Richiesta di colloquio - " + area + " - " + nome;
  var corpo = componiCorpo(nome, mail, tel, area, testo);
  return "mailto:" + DESTINATARIO +
    "?subject=" + encodeURIComponent(oggetto) +
    "&body=" + encodeURIComponent(corpo);
}

if (modulo != null) {
  var bottoneInvio = modulo.getElementsByTagName("button")[0];
  var invioInCorso = false;

  /* La validazione nativa si disattiva da qui e non con l'attributo novalidate
     nel markup: cosi' senza JavaScript il browser continua a bloccare i campi
     obbligatori, mentre con JavaScript i messaggi sono i nostri, in italiano e
     in un solo punto della pagina. */
  modulo.noValidate = true;

  modulo.onsubmit = function (e) {
    e.preventDefault();

    if (invioInCorso) {
      return;
    }

    var nome = valorePulito("c-nome");
    var mail = valorePulito("c-mail");
    var tel = valorePulito("c-tel");
    var area = valorePulito("c-area");
    var testo = valorePulito("c-testo");
    var consenso = document.getElementById("c-privacy");

    pulisciStati();

    if (nome == "") {
      segnalaErrore("c-nome", "Indichi nome e cognome: senza non sappiamo a chi rispondere.");
      return;
    }

    if (mail == "") {
      segnalaErrore("c-mail", "Indichi un indirizzo email: è il recapito su cui risponderemo.");
      return;
    }

    if (!emailPlausibile(mail)) {
      segnalaErrore("c-mail", "L'indirizzo email non sembra completo. Il formato atteso è nome@dominio.it.");
      return;
    }

    if (tel != "" && !telefonoPlausibile(tel)) {
      segnalaErrore("c-tel", "Il numero di telefono non sembra valido. Può lasciarlo vuoto: è facoltativo.");
      return;
    }

    if (area == "") {
      segnalaErrore("c-area", "Scelga l'area di interesse, così la richiesta arriva al professionista giusto.");
      return;
    }

    if (testo == "") {
      segnalaErrore("c-testo", "Descriva in poche righe la questione. Basta anche solo \"richiesta di appuntamento\".");
      return;
    }

    if (consenso == null || !consenso.checked) {
      segnalaErrore("c-privacy", "Per proseguire confermi di aver letto l'informativa privacy.");
      return;
    }

    var url = componiMailto(nome, mail, tel, area, testo);

    /* Mai accorciare il testo per farlo entrare: l'utente crederebbe di aver
       mandato tutto. Si ferma qui e glielo si dice. */
    if (url.length > LIMITE_URL) {
      segnalaErrore("c-testo", "La descrizione è troppo lunga per essere passata al programma di posta. La accorci, oppure ci scriva direttamente a " + DESTINATARIO + ".");
      return;
    }

    invioInCorso = true;

    /* Il bottone NON viene disabilitato: e' l'elemento che ha il fuoco in
       questo istante, e disabilitarlo lo farebbe cadere su <body> proprio
       mentre il messaggio dice che resta un'azione da compiere. Contro il
       doppio clic basta la guardia invioInCorso, che non tocca il fuoco. */
    mostraEsito("Stiamo aprendo il programma di posta del suo dispositivo con la richiesta già compilata: controlli che si apra e prema Invia, perché finché non lo fa la richiesta non ci arriva. Se non si apre nulla, può darsi che sul dispositivo non ce ne sia uno configurato: in tal caso ci scriva a " + DESTINATARIO + " o telefoni allo " + TELEFONO + ". I dati restano nel modulo, non deve riscriverli.", "esito-avviso");

    window.setTimeout(function () {
      invioInCorso = false;
    }, ATTESA_REINVIO);

    /* Non e' una navigazione HTTP: l'URL viene passato al sistema operativo e
       la pagina resta dov'e', con i campi compilati. */
    window.location.href = url;
  };
}
