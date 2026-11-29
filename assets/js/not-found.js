(function () {
  "use strict";
  var messages = {"fr": ["Page introuvable", "Retour à l’accueil"], "en": ["Page not found", "Back to home"], "es": ["Página no encontrada", "Volver al inicio"], "de": ["Seite nicht gefunden", "Zur Startseite"], "it": ["Pagina non trovata", "Torna alla home"], "nl": ["Pagina niet gevonden", "Terug naar de homepage"], "pt": ["Página não encontrada", "Voltar à página inicial"], "pl": ["Nie znaleziono strony", "Wróć na stronę główną"], "sv": ["Sidan hittades inte", "Till startsidan"], "da": ["Siden blev ikke fundet", "Tilbage til forsiden"], "no": ["Siden ble ikke funnet", "Tilbake til forsiden"]};
  var language = location.pathname.split("/")[1];
  if (!Object.hasOwn(messages, language) || language === "fr") return;
  document.documentElement.lang = language === "no" ? "nb" : language;
  document.title = messages[language][0] + " | Selamat Voyage";
  document.querySelector("h1").textContent = messages[language][0];
  var home = document.querySelector("#not-found-home");
  home.textContent = messages[language][1];
  home.href = "/" + language + "/";
})();
