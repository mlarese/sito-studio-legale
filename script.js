var modulo = document.getElementById("modulo-contatti");

if (modulo != null) {
  modulo.onsubmit = function (e) {
    e.preventDefault();

    var nome = document.getElementById("c-nome").value;
    var mail = document.getElementById("c-mail").value;
    var testo = document.getElementById("c-testo").value;
    var esito = document.getElementById("c-esito");

    if (nome == "") {
      esito.innerHTML = "Indicare nome e cognome";
      return;
    }

    if (mail == "") {
      esito.innerHTML = "Indicare un indirizzo email";
      return;
    }

    esito.innerHTML = "Richiesta inviata. La segreteria risponde entro due giorni lavorativi.";
  };
}

function apriSede(citta) {
  if (citta == "torino") {
    window.location = "contatti.html";
  }
  if (citta == "milano") {
    window.location = "contatti.html";
  }
}
