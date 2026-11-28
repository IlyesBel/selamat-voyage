/* Questionnaire Selamat Voyage.
   Aucun prix. La fin enregistre la demande (/api/lead/ : numéro, e-mail facultatif, réponses) puis ouvre WhatsApp
   avec un message pré-rempli contenant les réponses. ?dest=malaisie|vietnam|thailande (ou plusieurs, séparés par des virgules) pré-sélectionne les pays. */
(function () {
  "use strict";

  var WA = "33756893198";
  var IMG = "/assets/img/selamat/";
  var TL = "/assets/img/content/"; // photos Thaïlande provisoires (voir IMAGES.md)

  // ---------- icônes (traits, 24 px) ----------
  var P = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    mountain: '<path d="M3 19l6-10 4 6 3-4 5 8z"/>',
    temple: '<path d="M4 20h16M6 20v-7M18 20v-7M10 20v-7M14 20v-7M3 13h18L12 5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
    shuffle: '<path d="M4 7h4l8 10h4M4 17h4l8-10h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 3 3v3M9 12l2-4 4 2 2 3M11 8l-3 2v3"/>',
    run: '<circle cx="15" cy="4.5" r="1.8"/><path d="M6 21l4-5 3 2 1-5M8 11l3-3 4 1 2 3h3M10 16l-4-1"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><path d="M9.5 10l2 2 3-3.5"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14.5h2"/>',
    sofa: '<path d="M4 18v-3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M6 13V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M4 18h16"/>',
    gem: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M12 20L8 9l4-5 4 5z"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    group: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 15a5 5 0 0 1 6 5"/>',
    family: '<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="7" r="2.5"/><circle cx="12" cy="13" r="2"/><path d="M4 20a4 4 0 0 1 8-1M12 19a4 4 0 0 1 8 1M10 20a2 2 0 0 1 4 0"/>'
  };
  function ico(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + P[name] + "</g></svg>";
  }
  var STAR = '<svg class="ee-opt__star" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#fff"/><path fill="#7fd6a4" d="M12 4.5l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5L4.8 9.7l5-.6z"/></svg>';
  // Textes traduits : les pages en d'autres langues chargent assets/js/i18n/<langue>.js (window.SV_L) ; sinon français.
  var L = window.SV_L || {};
  function t(s) { var k = s.trim(), v = L[s] || L[k]; return v ? s.replace(k, v.trim()) : s; }
  var LANG = (document.documentElement.lang || "fr").slice(0, 2);
  var CHECK = '<span class="ee-check">' + ico("check") + "</span>";

  // ---------- données ----------
  var COUNTRIES = {
    malaisie: { name: t("Malaisie"), photo: IMG + "malaisie-paysage-w1080.webp", thumb: IMG + "tioman-snorkeling-w500.webp" },
    vietnam: { name: t("Vietnam"), photo: IMG + "vietnam/ha-giang-2-w1080.webp", thumb: IMG + "vietnam/ha-giang-2-w500.webp" },
    thailande: { name: t("Thaïlande"), photo: TL + "thailand-krabi-maya-bay-1b154-w1080.webp", thumb: TL + "thailand-ang-thong-marine-nationalpark-b46f9-w480.webp" },
    combine: { name: t("Combiné"), photo: IMG + "langkawi-croisiere-bbq-2-w1080.webp", thumb: IMG + "langkawi-croisiere-bbq-2-w500.webp", sub: t("Malaisie + Thaïlande ou Vietnam") }
  };
  var HIGHLIGHTS = {
    malaisie: [["Langkawi", IMG + "langkawi-skycab-w500.webp"], ["Tioman", IMG + "tioman-snorkeling-2-w500.webp"],
               [t("Semporna (Bornéo)"), IMG + "borneo-semporna-w500.webp"], [t("Kinabatangan (Bornéo)"), IMG + "borneo-kinabatangan-w500.webp"],
               ["Cameron Highlands", IMG + "cameron-the-w500.webp"], [t("Kuala Lumpur et Kuala Gandah"), IMG + "kuala-gandah-elephants-w500.webp"]],
    vietnam: [[t("Boucle de Ha Giang"), IMG + "vietnam/ha-giang-2-w500.webp"], ["Mui Né", IMG + "vietnam/mui-ne-1-w500.webp"],
              [t("Baie d'Halong"), IMG + "vietnam/halong-3-w500.webp"], ["Hội An", IMG + "vietnam/hoi-an-4-w500.webp"]],
    thailande: [["Koh Samui", TL + "thailand-ang-thong-marine-nationalpark-b46f9-w480.webp"], ["Phuket", TL + "tha-phuket-w600.webp"],
                ["Krabi", TL + "thailand-railay-beach-b5b65-w800.webp"], ["Koh Lipe", TL + "thailand-krabi-koh-phi-phi-ed826-w480.webp"]]
  };
  var MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."].map(t);
  var MONTHS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"].map(t);

  // ---------- état ----------
  var params = new URLSearchParams(location.search);
  // Questionnaire intégré en section (#quiz) sur les pages du site : le pays de la page est présélectionné.
  var host = document.getElementById("quiz");
  var preset = (params.get("dest") || (host && host.getAttribute("data-dest")) || "").split(",").filter(function (d) { return COUNTRIES[d]; });
  var S = {
    dest: preset,
    adults: 2, children: 0, babies: 0,
    dateMode: "flex", months: [], from: "", to: "",
    duration: null, highlights: [], dunno: true,
    budget: null, wa: "", email: ""
  };
  var PHONE_RE = /^\+?[0-9 ().-]{6,24}$/;

  ["adults", "children", "babies"].forEach(function (k) { // nombre de voyageurs venant d'une page pays
    var v = parseInt(params.get(k), 10);
    if (!isNaN(v)) S[k] = Math.max(k === "adults" ? 1 : 0, Math.min(12, v));
  });

  var STEPS = ["destination", "travelers", "dates", "duration", "highlights", "budget", "processing", "done"];
  var i = preset.length ? 1 : 0;

  var body = document.getElementById("ee-body");
  var foot = document.getElementById("ee-foot");
  var back = document.getElementById("ee-back");
  var next = document.getElementById("ee-next");
  var bar = document.getElementById("ee-progress");
  var photo = document.getElementById("ee-photo");
  var vtitle = document.getElementById("ee-visual-title");

  // Mesure du questionnaire (analytics.js, sans cookie) : démarrage, chaque étape franchie, fin. Jamais le numéro ni l'e-mail.
  function track(ev, props) {
    if (window.posthog && window.posthog.capture) window.posthog.capture(ev, Object.assign({ page: location.pathname, embedded: !!host }, props || {}));
  }
  var started = false;
  function trackStart() { if (!started) { started = true; track("quiz_started", { step: STEPS[i] }); } }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function destLabel() {
    if (!S.dest.length) return t("Asie du Sud-Est");
    return S.dest.map(function (d) { return COUNTRIES[d].name; }).join(" + ");
  }
  function mainDest() { return S.dest.filter(function (d) { return d !== "combine"; })[0] || (S.dest[0] === "combine" ? "combine" : "malaisie"); }

  function opt(group, value, label, sub, icon, selected, star) {
    return '<button type="button" class="ee-opt' + (sub ? " ee-opt--tall" : "") + '" data-group="' + group + '" data-value="' + esc(value) + '" aria-pressed="' + (selected ? "true" : "false") + '">' +
      (icon ? ico(icon) : "") + '<span class="ee-opt__text"><span>' + esc(label) + "</span>" + (sub ? '<span class="ee-opt__sub">' + esc(sub) + "</span>" : "") + "</span>" + (star ? STAR : "") + "</button>";
  }
  function photoOpt(group, value, label, sub, img, checked, big) {
    return '<button type="button" role="checkbox" class="ee-opt ee-photo' + (big ? " ee-photo--big" : "") + '" data-group="' + group + '" data-value="' + esc(value) + '" aria-checked="' + (checked ? "true" : "false") + '">' +
      '<img src="' + img + '" alt="" loading="lazy" decoding="async"><span class="ee-opt__text"><span>' + esc(label) + "</span>" +
      (sub ? '<span class="ee-opt__sub">' + esc(sub) + "</span>" : "") + "</span>" + CHECK + "</button>";
  }
  function head(q, hint, withTitle) {
    return (withTitle ? '<h2 class="ee__title">' + esc(t("Votre voyage – ") + destLabel()) + "</h2>" : "") +
      '<h2 class="ee__q">' + esc(q) + "</h2>" + (hint ? '<p class="ee__hint">' + ico("info") + "<span>" + esc(hint) + "</span></p>" : "");
  }
  var RECO = '<p class="ee__note ee__note--star">' + STAR.replace('class="ee-opt__star"', 'width="20" height="20"') + "<span>" + t("Notre recommandation pour un premier voyage") + "</span></p>";

  // ---------- écrans ----------
  var R = {
    destination: function () {
      var h = head(t("Où souhaitez-vous partir ?"), t("Vous pouvez choisir plusieurs pays."), false) + '<div class="ee-options">';
      ["malaisie", "vietnam", "thailande", "combine"].forEach(function (k, n) {
        var c = COUNTRIES[k];
        h += photoOpt("dest", k, c.name, n === 0 ? t("Notre spécialité : nous y vivons depuis 4 ans") : c.sub, c.thumb, S.dest.indexOf(k) > -1, false);
      });
      return h + "</div>";
    },
    travelers: function () {
      function row(key, label, sub, min) {
        return '<div class="ee-counter"><div><span class="ee-counter__label">' + label + '</span><span class="ee-counter__sub">' + sub + "</span></div>" +
          '<div class="ee-counter__ctrl"><button type="button" class="ee-round" data-count="' + key + '" data-step="-1" aria-label="' + t("Retirer : ") + label + '"' + (S[key] <= min ? " disabled" : "") + ">" + ico("minus") + "</button>" +
          '<span class="ee-counter__val" aria-live="polite">' + S[key] + "</span>" +
          '<button type="button" class="ee-round" data-count="' + key + '" data-step="1" aria-label="' + t("Ajouter : ") + label + '"' + (S[key] >= 12 ? " disabled" : "") + ">" + ico("plus") + "</button></div></div>";
      }
      return head(t("Combien de personnes participeront à ce voyage ?"), null, true) +
        '<div class="ee-counters">' + row("adults", t("Adultes"), t("À partir de 13 ans"), 1) + row("children", t("Enfants"), t("2 à 12 ans"), 0) + row("babies", t("Enfants en bas âge"), t("Moins de 2 ans"), 0) + "</div>";
    },
    dates: function () {
      var h = head(t("Quand souhaitez-vous partir ?"), null, false) +
        '<div class="ee-toggle-row"><div class="ee-toggle" role="group" aria-label="' + t("Type de dates") + '">' +
        '<button type="button" data-datemode="flex" aria-pressed="' + (S.dateMode === "flex") + '">' + ico("check") + t("Flexible") + "</button>" +
        '<button type="button" data-datemode="cal" aria-pressed="' + (S.dateMode === "cal") + '">' + ico("check") + t("Calendrier") + "</button></div></div>";
      if (S.dateMode === "flex") {
        h += '<p class="ee__note">' + ico("info") + "<span>" + t("Maximum 3 mois consécutifs") + "</span></p><div class=\"ee-months\">";
        var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1);
        for (var n = 0; n < 12; n++) {
          var key = d.getFullYear() + "-" + (d.getMonth() + 1);
          h += '<button type="button" class="ee-month" data-month="' + key + '" aria-pressed="' + (S.months.indexOf(key) > -1) + '"><b>' + MONTHS[d.getMonth()] + "</b><span>" + d.getFullYear() + "</span></button>";
          d.setMonth(d.getMonth() + 1);
        }
        h += "</div>";
      } else {
        var min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
        h += '<div class="ee-dates"><label>' + t("Départ") + '<input type="date" id="ee-from" min="' + min + '" value="' + S.from + '"></label>' +
          '<label>' + t("Retour") + '<input type="date" id="ee-to" min="' + (S.from || min) + '" value="' + S.to + '"></label></div>';
      }
      return h;
    },
    duration: function () {
      var o = [["3-5", t("3 à 5 jours"), t("Un petit aperçu")], ["6-9", t("6 à 9 jours"), t("Une bonne semaine")], ["10-14", t("10 à 14 jours"), t("Le grand voyage")], ["15+", t("15 jours et plus"), t("L'expédition complète")]];
      return head(t("Combien de temps souhaitez-vous partir ?"), null, false) + '<div class="ee-options ee-options--2">' +
        o.map(function (x) { return opt("duration", x[0], x[1], x[2], "cal", S.duration === x[0], x[0] === "10-14"); }).join("") + "</div>" + RECO;
    },
    highlights: function () {
      var keys = S.dest.filter(function (d) { return HIGHLIGHTS[d]; });
      if (S.dest.indexOf("combine") > -1 || !keys.length) keys = keys.length ? keys : ["malaisie"];
      if (S.dest.indexOf("combine") > -1 && keys.indexOf("malaisie") < 0) keys.unshift("malaisie");
      var h = head(t("Qu'aimeriez-vous voir ?"), t("Sélectionnez les options de votre choix."), false) +
        '<button type="button" role="checkbox" class="ee-dunno" data-dunno aria-checked="' + S.dunno + '">' + CHECK + "<span>" + t("Je ne sais pas – conseillez-moi") + "</span></button><div class=\"ee-options\">";
      keys.forEach(function (k) {
        HIGHLIGHTS[k].forEach(function (x) { h += photoOpt("hl", x[0], x[0], keys.length > 1 ? COUNTRIES[k].name : null, x[1], S.highlights.indexOf(x[0]) > -1); });
      });
      return h + "</div>";
    },
    budget: function () {
      var o = [[t("Petit budget"), t("L'essentiel, bien choisi"), "wallet"], [t("Confort"), t("Le bon équilibre"), "sofa"], [t("Haut de gamme"), t("Les plus belles adresses"), "gem"]];
      return head(t("Quel est votre budget ?"), t("Vous pourrez modifier ces informations plus tard."), false) + '<div class="ee-options">' +
        o.map(function (x) { return opt("budget", x[0], x[0], x[1], x[2], S.budget === x[0]); }).join("") + "</div>" +
        '<p class="ee__note">' + ico("info") + "<span>" + t("Aucun prix n'est affiché sur le site : nous vous faisons une proposition personnalisée sur WhatsApp.") + "</span></p>";
    },
    processing: function () {
      return '<div class="ee-proc"><p class="ee-proc__label" id="ee-proc-label">' + t("Étape 1 sur 3") + '</p><div class="ee-proc__bar"><i id="ee-proc-bar"></i></div>' +
        '<p class="ee-proc__text" id="ee-proc-text">' + t("Analyse de vos envies") + '</p><div class="ee-proc__dots"><i class="is-on"></i><i></i><i></i></div></div>';
    },
    done: function () {
      var rows = recap().map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
      return '<div class="ee-done"><svg class="ee-done__icon" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 49l12 12 25-26" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<h2 class="ee-done__title">' + t("Votre demande d'itinéraire est prête") + '</h2>' +
        '<p class="ee-done__text">' + t("Laissez-nous votre numéro WhatsApp : nous vous répondons en français avec un itinéraire sur‑mesure et gratuit.") + '</p>' +
        '<div class="ee-contact"><label class="ee-contact__field"><span>' + t("Votre numéro WhatsApp") + '</span>' +
        '<input id="ee-wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="+33 6 12 34 56 78" value="' + esc(S.wa) + '" required></label>' +
        '<label class="ee-contact__field"><span>' + t("Votre e-mail") + ' <em>' + t("(facultatif)") + '</em></span>' +
        '<input id="ee-email" type="email" autocomplete="email" placeholder="' + t("vous@exemple.fr") + '" value="' + esc(S.email) + '"></label></div>' +
        '<dl class="ee-recap">' + rows + "</dl></div>";
    }
  };

  function recap() {
    var trav = S.adults + " " + (S.adults > 1 ? t("adultes") : t("adulte")) +
      (S.children ? ", " + S.children + " " + (S.children > 1 ? t("enfants") : t("enfant")) : "") +
      (S.babies ? ", " + S.babies + " " + (S.babies > 1 ? t("bébés") : t("bébé")) : "");
    var when;
    if (S.dateMode === "cal" && S.from) when = t("du ") + fmt(S.from) + (S.to ? t(" au ") + fmt(S.to) : "");
    else if (S.months.length) when = S.months.map(function (k) { var p = k.split("-"); return MONTHS_LONG[p[1] - 1] + " " + p[0]; }).join(", ");
    else when = t("Dates flexibles");
    var DUR = { "3-5": t("3 à 5 jours"), "6-9": t("6 à 9 jours"), "10-14": t("10 à 14 jours"), "15+": t("15 jours et plus") };
    return [[t("Destination"), destLabel()], [t("Voyageurs"), trav], [t("Quand"), when], [t("Durée"), DUR[S.duration] || "—"],
            [t("Envies"), S.dunno && !S.highlights.length ? t("Conseillez-moi") : S.highlights.join(", ") || "—"],
            [t("Budget"), S.budget || "—"]];
  }
  function fmt(iso) { var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }

  function valid() {
    switch (STEPS[i]) {
      case "destination": return S.dest.length > 0;
      case "dates": return S.dateMode === "flex" ? true : !!S.from;
      case "duration": return !!S.duration;
      case "highlights": return S.dunno || S.highlights.length > 0;
      case "budget": return !!S.budget;
      case "done": return PHONE_RE.test(S.wa.trim());
      default: return true;
    }
  }

  function render() {
    var step = STEPS[i];
    var fresh = render.last !== step; // le fondu ne joue qu'au changement d'écran
    render.last = step;
    body.innerHTML = '<div class="ee__step' + (fresh ? " ee__step--in" : "") + '">' + R[step]() + "</div>";
    if (fresh) body.scrollTop = 0;
    var questions = STEPS.length - 2;
    bar.style.width = Math.min(100, Math.round((Math.min(i, questions) + 1) / (questions + 1) * 100)) + "%";
    back.disabled = i === 0;
    next.disabled = !valid();
    foot.hidden = step === "processing";
    var nav = document.getElementById("ee-nav");
    nav.classList.toggle("ee__nav--single", step === "done");
    back.hidden = step === "done";
    next.querySelector(".btn__label").textContent = step === "done" ? t("Recevoir mon itinéraire sur WhatsApp") : t("Suivant");
    var c = COUNTRIES[mainDest()];
    if (photo.getAttribute("src") !== c.photo) photo.src = c.photo;
    vtitle.textContent = S.dest.length ? t("Votre voyage – ") + destLabel() : t("Votre voyage sur‑mesure");
    if (step === "processing") runProcessing();
    var first = body.querySelector("button, input");
    if (render.focus && first) first.focus({ preventScroll: true });
    render.focus = true;
  }

  function runProcessing() {
    var texts = [t("Analyse de vos envies"), t("Choix des étapes et des excursions"), t("Préparation de votre itinéraire")];
    var n = 0;
    function tick() {
      document.getElementById("ee-proc-label").textContent = t("Étape ") + (n + 1) + t(" sur 3");
      document.getElementById("ee-proc-text").textContent = texts[n];
      var dots = body.querySelectorAll(".ee-proc__dots i");
      dots.forEach(function (d, k) { d.classList.toggle("is-on", k === n); });
      var b = document.getElementById("ee-proc-bar");
      b.style.transition = "none"; b.style.width = "0";
      requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.transition = ""; b.style.width = "100%"; }); });
      setTimeout(function () { if (++n < 3) tick(); else { i++; render(); } }, 1700);
    }
    tick();
  }

  function consecutive(list) {
    var idx = list.map(function (k) { var p = k.split("-"); return p[0] * 12 + (p[1] - 1); }).sort(function (a, b) { return a - b; });
    for (var k = 1; k < idx.length; k++) if (idx[k] !== idx[k - 1] + 1) return false;
    return true;
  }

  function sendWhatsApp() {
    // Enregistre la demande (base du VPS + notification Discord, via /api/lead) sans attendre la réponse,
    // pour que l'ouverture de WhatsApp reste liée au clic (sinon le navigateur la bloque).
    var answers = {};
    recap().forEach(function (r) { answers[r[0]] = r[1]; });
    try {
      // « /api/lead/ » avec la barre finale : le site ajoute cette barre à toutes les adresses (trailingSlash),
      // sans elle la demande passait par une redirection en plus.
      fetch("/api/lead/", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ whatsapp: S.wa.trim(), email: S.email.trim(), answers: answers, source: location.pathname }) })
        .then(function (r) { if (!r.ok) track("lead_save_failed", { status: r.status }); })
        .catch(function () { track("lead_save_failed", { status: "network" }); });
    } catch (err) { /* ancien navigateur : WhatsApp s'ouvre quand même */ }
    // Mesure d'audience (analytics.js) : seulement les choix du questionnaire, jamais le numéro ni l'e-mail.
    track("quiz_completed", { answers: answers, with_email: !!S.email.trim() });
    // message WhatsApp : en français sur le site français, en anglais ailleurs (l'équipe répond en anglais)
    var lines = [LANG === "fr" ? "Bonjour Selamat Voyage ! Voici ma demande d'itinéraire sur-mesure :" : "Hello Selamat Voyage! Here is my custom itinerary request:", ""];
    recap().forEach(function (r) { lines.push("• " + r[0] + " : " + r[1]); });
    lines.push("", LANG === "fr" ? "Merci !" : "Thank you!");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  }

  // ---------- interactions ----------
  body.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    trackStart();
    var g = b.dataset.group, v = b.dataset.value;
    if (g === "dest") {
      var at = S.dest.indexOf(v);
      if (at > -1) S.dest.splice(at, 1); else S.dest.push(v);
      S.highlights = [];
    } else if (g === "hl") {
      var h = S.highlights.indexOf(v);
      if (h > -1) S.highlights.splice(h, 1); else S.highlights.push(v);
      S.dunno = S.highlights.length === 0 ? S.dunno : false;
    } else if (g) {
      S[g] = v;
    } else if (b.hasAttribute("data-dunno")) {
      S.dunno = !S.dunno;
      if (S.dunno) S.highlights = [];
    } else if (b.dataset.count) {
      var key = b.dataset.count, min = key === "adults" ? 1 : 0;
      S[key] = Math.max(min, Math.min(12, S[key] + Number(b.dataset.step)));
    } else if (b.dataset.datemode) {
      S.dateMode = b.dataset.datemode;
    } else if (b.dataset.month) {
      var m = b.dataset.month, mi = S.months.indexOf(m);
      if (mi > -1) S.months.splice(mi, 1);
      else {
        var tryList = S.months.concat([m]);
        S.months = tryList.length <= 3 && consecutive(tryList) ? tryList : [m];
      }
    } else return;
    var y = body.scrollTop;
    render.focus = false;
    render();
    body.scrollTop = y;
    var again = body.querySelector('[data-group="' + (g || "") + '"][data-value="' + (v || "").replace(/"/g, '\\"') + '"]') ||
      (b.dataset.count && body.querySelector('[data-count="' + b.dataset.count + '"][data-step="' + b.dataset.step + '"]')) ||
      (b.dataset.month && body.querySelector('[data-month="' + b.dataset.month + '"]')) ||
      (b.dataset.datemode && body.querySelector('[data-datemode="' + b.dataset.datemode + '"]')) ||
      (b.hasAttribute("data-dunno") && body.querySelector("[data-dunno]"));
    if (again && !again.disabled) again.focus({ preventScroll: true });
  });
  body.addEventListener("change", function (e) {
    if (e.target.id === "ee-from") { S.from = e.target.value; if (S.to && S.to < S.from) S.to = ""; render.focus = false; render(); }
    if (e.target.id === "ee-to") { S.to = e.target.value; next.disabled = !valid(); }
  });
  body.addEventListener("input", function (e) {
    if (e.target.id === "ee-wa") { S.wa = e.target.value; next.disabled = !valid(); }
    if (e.target.id === "ee-email") { S.email = e.target.value; }
  });
  document.getElementById("ee").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!valid()) return;
    if (STEPS[i] === "done") { sendWhatsApp(); return; }
    trackStart();
    track("quiz_answered", { step: STEPS[i], step_index: i + 1 });
    i++;
    render();
    if (!host) window.scrollTo({ top: 0, behavior: "smooth" });
    else if (document.getElementById("ee").getBoundingClientRect().top < 0) document.getElementById("ee").scrollIntoView({ behavior: "smooth" });
  });
  back.addEventListener("click", function () {
    if (i === 0) return;
    i--;
    if (STEPS[i] === "processing") i--;
    render();
  });

  // Sur les pages avec la section, les liens « Je planifie mon voyage » (/planifier/…) y mènent directement,
  // avec le pays du lien coché (?dest=…).
  if (host) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href*="' + (window.SV_PLAN || "/planifier/") + '"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      e.preventDefault();
      var q = new URL(a.href, location.href).searchParams;
      var d = (q.get("dest") || "").split(",").filter(function (x) { return COUNTRIES[x]; });
      if (d.length && i === 0) { S.dest = d; S.highlights = []; }
      ["adults", "children", "babies"].forEach(function (k) { if (q.get(k) !== null && !isNaN(+q.get(k))) S[k] = +q.get(k); });
      render.focus = false;
      render();
      host.scrollIntoView({ behavior: "smooth" });
    });
  }

  render.focus = false;
  render();
})();
