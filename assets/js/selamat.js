/* Ajouts Selamat Voyage aux pages du site.
   Formulaire intégré des pages pays : envoie le nombre de voyageurs choisi au questionnaire /planifier/. */
(function () {
  "use strict";
  document.querySelectorAll("form[data-lead-planifier]").forEach(function (form) {
    form.addEventListener("submit", function () {
      var keys = ["adults", "children", "babies"];
      form.querySelectorAll("[data-counter]").forEach(function (row, i) {
        var v = row.querySelector("[data-value]");
        if (!v || !keys[i]) return;
        var input = form.querySelector('input[name="' + keys[i] + '"]') || document.createElement("input");
        input.type = "hidden";
        input.name = keys[i];
        input.value = String(parseInt(v.textContent, 10) || 0);
        form.appendChild(input);
      });
    });
  });
})();

/* Galerie photo des fiches excursion (28/11/2026) : le bouton « Voir toutes les photos » ne faisait rien.
   Il ouvre maintenant une fenêtre plein écran avec toutes les photos de l'excursion en grand format (data-photos),
   l'une sous l'autre ; fermeture par le bouton ×, la touche Échap ou le bouton retour du téléphone. */
(function () {
  "use strict";
  var CLOSE = { fr: "Fermer", en: "Close", es: "Cerrar", de: "Schließen", it: "Chiudi", nl: "Sluiten", pt: "Fechar",
                pl: "Zamknij", sv: "Stäng", da: "Luk", nb: "Lukk", no: "Lukk" };
  var lang = (document.documentElement.lang || "fr").slice(0, 2);
  document.querySelectorAll(".tmosaic__all[data-photos]").forEach(function (btn) {
    var photos = btn.getAttribute("data-photos").split("|").filter(Boolean);
    var alt = btn.getAttribute("data-alt") || "";
    var dlg;
    function build() {
      dlg = document.createElement("dialog");
      dlg.className = "sv-gallery";
      dlg.setAttribute("aria-label", btn.getAttribute("aria-label") || alt);
      dlg.innerHTML = '<button type="button" class="sv-gallery__close" aria-label="' + (CLOSE[lang] || CLOSE.en) + '">×</button>' +
        '<div class="sv-gallery__list" tabindex="0">' + photos.map(function (src, k) {
          return '<img src="' + src + '" alt="' + alt.replace(/"/g, "&quot;") + " – " + (k + 1) + "/" + photos.length + '" loading="' + (k < 2 ? "eager" : "lazy") + '" decoding="async">';
        }).join("") + "</div>";
      document.body.appendChild(dlg);
      dlg.querySelector(".sv-gallery__close").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", function () {
        document.documentElement.style.overflow = "";
        if (history.state && history.state.svGallery) history.back();
        btn.focus();
      });
    }
    btn.addEventListener("click", function () {
      if (!dlg) build();
      document.documentElement.style.overflow = "hidden";
      dlg.showModal();
      dlg.querySelector(".sv-gallery__list").scrollTop = 0;
      history.pushState({ svGallery: 1 }, "");  // le bouton retour du téléphone ferme la galerie au lieu de quitter la page
      if (window.posthog && window.posthog.capture) window.posthog.capture("gallery_open", { page: location.pathname, photos: photos.length });
    });
    window.addEventListener("popstate", function () { if (dlg && dlg.open) { history.replaceState(null, ""); dlg.close(); } });
  });
})();
