/* Newsletter Selamat Voyage : envoie l'adresse à /api/newsletter (fonction Vercel -> Resend), sans recharger la page. */
(function () {
  "use strict";
  var L = window.SV_L || {};
  function t(x) { return L[x] || x; }
  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    var input = form.querySelector('input[type="email"]');
    var btn = form.querySelector('button[type="submit"]');
    var label = btn && btn.querySelector(".btn__label");
    var box = form.parentNode.querySelector("[data-newsletter-consent]");
    var consent = box && box.querySelector("input");
    var msg = form.parentNode.querySelector("[data-newsletter-msg]");
    var initial = label ? label.textContent : "";

    function say(text, kind) {
      if (!msg) return;
      msg.textContent = text;
      msg.className = "newsletter__msg" + (kind ? " newsletter__msg--" + kind : "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (input.value || "").trim();
      if (!email || !input.checkValidity()) { say(t("Merci d'indiquer une adresse e-mail valide."), "error"); input.focus(); return; }
      if (consent && !consent.checked) { say(t("Merci de cocher la case pour accepter de recevoir la newsletter."), "error"); consent.focus(); return; }
      btn.disabled = true;
      if (label) label.textContent = t("Envoi…");
      say("", "");
      var hp = form.querySelector('input[name="website"]');
      fetch(form.getAttribute("action"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, consent: !!(consent && consent.checked), website: hp ? hp.value : "", lang: document.documentElement.lang || "fr" })
      }).then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (data) {
          if (data && data.ok) {
            say(data.already ? t("Vous êtes déjà inscrit(e), merci ! À très vite dans votre boîte mail.") :
              t("Merci, c'est fait ! Vous recevrez bientôt nos idées de voyage."), "ok");
            form.reset();
            if (consent) consent.checked = false;
          } else if (data && data.error === "email") {
            say(t("Cette adresse e-mail ne semble pas valide."), "error");
          } else {
            say(t("L'inscription n'a pas fonctionné. Réessayez dans un instant, ou écrivez-nous sur WhatsApp."), "error");
          }
        })
        .catch(function () { say(t("L'inscription n'a pas fonctionné. Vérifiez votre connexion et réessayez."), "error"); })
        .then(function () { btn.disabled = false; if (label) label.textContent = initial; });
    });
  });
})();
