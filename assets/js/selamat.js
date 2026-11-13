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
