/* Questionnaire Selamat Voyage. L'API confirme l'enregistrement avant d'afficher le succès.
   Le voyageur peut aussi prendre contact par e-mail ou ouvrir un brouillon WhatsApp. */
(function () {
  "use strict";

  var WA = "33761076318";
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
    malaisie: { name: t("Malaisie"), photo: IMG + "malaisie-paysage-w1080.webp", thumb: "/assets/img/quiz/tioman-snorkeling-12ae4e76.webp" },
    vietnam: { name: t("Vietnam"), photo: IMG + "vietnam/ha-giang-2-w1080.webp", thumb: "/assets/img/quiz/ha-giang-2-103e33b1.webp" },
    thailande: { name: t("Thaïlande"), photo: TL + "thailand-krabi-maya-bay-1b154-w1080.webp", thumb: "/assets/img/quiz/thailand-ang-thong-marine-nationalpark-b46f9-c1259fa2.webp" }
  };
  var HIGHLIGHTS = {
    malaisie: [["Langkawi", "/assets/img/quiz/langkawi-skycab-ec75d6b8.webp"], ["Tioman", "/assets/img/quiz/tioman-snorkeling-2-bd033613.webp"],
               [t("Semporna (Bornéo)"), "/assets/img/quiz/borneo-semporna-44036a02.webp"], [t("Kinabatangan (Bornéo)"), "/assets/img/quiz/borneo-kinabatangan-a6528f32.webp"],
               ["Cameron Highlands", "/assets/img/quiz/cameron-the-87dd3d75.webp"], [t("Kuala Lumpur et Kuala Gandah"), "/assets/img/quiz/kuala-gandah-elephants-f610cc35.webp"]],
    vietnam: [[t("Boucle de Ha Giang"), "/assets/img/quiz/ha-giang-2-103e33b1.webp"], ["Mui Né", "/assets/img/quiz/mui-ne-1-33bd55ba.webp"],
              [t("Baie d'Halong"), "/assets/img/quiz/halong-3-eb67c535.webp"], ["Hội An", "/assets/img/quiz/hoi-an-4-e98452d3.webp"]],
    thailande: [["Koh Samui", "/assets/img/quiz/thailand-ang-thong-marine-nationalpark-b46f9-c1259fa2.webp"], ["Phuket", "/assets/img/quiz/tha-phuket-24a0c31d.webp"],
                ["Krabi", "/assets/img/quiz/thailand-railay-beach-b5b65-24a69d15.webp"], ["Koh Lipe", "/assets/img/quiz/thailand-krabi-koh-phi-phi-ed826-c9e4d75e.webp"]]
  };
  var MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."].map(t);
  var monthFormat = new Intl.DateTimeFormat(LANG, { month: "long" });
  var MONTHS_LONG = Array.from({ length: 12 }, function (_, month) { return monthFormat.format(new Date(2020, month, 1)); });

  // ---------- état ----------
  var params = new URLSearchParams(location.search);
  // Questionnaire intégré en section (#quiz) sur les pages du site : le pays de la page est présélectionné.
  var host = document.getElementById("quiz");
  function selectedCountries(value) {
    var keys = (value || "").split(",");
    var countries = ["malaisie", "vietnam", "thailande"].filter(function (d) { return keys.includes(d); });
    return !countries.length && keys.includes("combine") ? ["malaisie"] : countries;
  }
  var requested = params.get("dest") || (host && host.getAttribute("data-dest")) || "";
  var preset = selectedCountries(requested);
  var chooseCombination = requested === "combine";
  var submitting = false;
  var saveFailed = false;
  var lastSubmission;
  var S = {
    dest: preset,
    adults: 2, children: 0, babies: 0,
    dateMode: "flex", months: [], from: "", to: "",
    duration: null, highlights: [], dunno: true,
    budget: null, wa: "", email: "", cc: "", waTouched: false
  };
  // Indicatifs proposés devant le numéro WhatsApp : [code, drapeau, indicatif, exemple de numéro national]. Le numéro est
  // envoyé au format international (+33 6…) : l'équipe en Malaisie ne peut rien faire d'un « 06… » sans indicatif.
  var CC = [["FR", "🇫🇷", "33", "6 12 34 56 78"], ["BE", "🇧🇪", "32", "470 12 34 56"], ["CH", "🇨🇭", "41", "78 123 45 67"],
            ["LU", "🇱🇺", "352", "621 123 456"], ["CA", "🇨🇦", "1", "514 123 4567"], ["GB", "🇬🇧", "44", "7400 123456"],
            ["DE", "🇩🇪", "49", "1512 3456789"], ["ES", "🇪🇸", "34", "612 34 56 78"], ["IT", "🇮🇹", "39", "312 345 6789"],
            ["NL", "🇳🇱", "31", "6 12345678"], ["PT", "🇵🇹", "351", "912 345 678"], ["PL", "🇵🇱", "48", "512 345 678"],
            ["SE", "🇸🇪", "46", "70 123 45 67"], ["DK", "🇩🇰", "45", "20 12 34 56"], ["NO", "🇳🇴", "47", "412 34 567"],
            ["MY", "🇲🇾", "60", "12 345 6789"], ["US", "🇺🇸", "1", "202 555 0123"]];
  S.cc = { fr: "FR", en: "GB", de: "DE", es: "ES", it: "IT", nl: "NL", pt: "PT", pl: "PL", sv: "SE", da: "DK", nb: "NO", no: "NO" }[LANG] || "FR";
  var regionNames = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames([LANG], { type: "region" }) : null;
  function ccInfo() { return CC.filter(function (c) { return c[0] === S.cc; })[0] || CC[0]; }
  var phoneLibraryRequested = false;
  function loadPhoneLibrary() {
    if (phoneLibraryRequested || window.libphonenumber) return;
    phoneLibraryRequested = true;
    var script = document.createElement("script");
    script.src = "/assets/js/vendor/libphonenumber-1.13.17.js";
    script.onload = function () { phoneState(false); };
    script.onerror = function () { phoneLibraryRequested = false; };
    document.head.appendChild(script);
  }
  function parsedPhone() {
    return window.libphonenumber?.parsePhoneNumberFromString(S.wa.trim().replace(/^00/, "+"), {
      defaultCountry: S.cc,
      extract: false
    });
  }
  function phoneOK() { return Boolean(parsedPhone()?.isValid()); }

  ["adults", "children", "babies"].forEach(function (k) { // nombre de voyageurs venant d'une page pays
    var v = parseInt(params.get(k), 10);
    if (!isNaN(v)) S[k] = Math.max(k === "adults" ? 1 : 0, Math.min(12, v));
  });

  // 28/11/2026 : plus d'écran « Analyse de vos envies » (5 s d'attente pour rien) ; « sent » = confirmation après l'envoi
  var STEPS = ["destination", "travelers", "dates", "duration", "highlights", "budget", "done", "sent"];
  var i = preset.length && !chooseCombination ? 1 : 0;

  var body = document.getElementById("ee-body");
  var foot = document.getElementById("ee-foot");
  var back = document.getElementById("ee-back");
  var next = document.getElementById("ee-next");
  var bar = document.getElementById("ee-progress");
  var photo = document.getElementById("ee-photo");
  var mobilePhoto = photo?.parentElement.querySelector("[data-sv-quiz-photo]");
  var vtitle = document.getElementById("ee-visual-title");

  // Mesure du questionnaire (analytics.js, sans cookie) : démarrage, chaque étape franchie, fin. Jamais le numéro ni l'e-mail.
  function track(ev, props) {
    window.SVMeasurement?.track(ev, props);
  }
  var started = false;
  function trackStart() { if (!started) { started = true; track("quiz_started", { step: STEPS[i] }); } }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function destLabel() {
    if (!S.dest.length) return t("Asie du Sud-Est");
    return S.dest.map(function (d) { return COUNTRIES[d].name; }).join(" + ");
  }
  function mainDest() { return S.dest[0] || "malaisie"; }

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
      ["malaisie", "vietnam", "thailande"].forEach(function (k, n) {
        var c = COUNTRIES[k];
        h += photoOpt("dest", k, c.name, n === 0 ? t("Notre spécialité : nous y vivons depuis 4 ans") : c.sub, c.thumb, S.dest.indexOf(k) > -1, false);
      });
      return h + "</div>" + (chooseCombination ? '<p class="ee-small">' + t("Choisissez au moins deux pays pour combiner votre voyage.") + "</p>" : "");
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
        if (consecutive(S.months)) {
          h += '<p class="ee__note">' + ico("info") + "<span>" + t("Maximum 3 mois consécutifs") + "</span></p>";
        } else {
          var fixMonths = {
            fr: "Sélectionnez le mois intermédiaire ou gardez un seul mois.",
            en: "Select the month in between or keep only one month.",
            es: "Seleccione el mes intermedio o deje un solo mes.",
            it: "Seleziona il mese intermedio o mantieni un solo mese.",
            de: "Wählen Sie den Monat dazwischen oder nur einen Monat aus.",
            nl: "Selecteer de tussenliggende maand of kies één maand.",
            pt: "Selecione o mês intermédio ou mantenha apenas um mês.",
            sv: "Välj månaden däremellan eller behåll bara en månad.",
            nb: "Velg måneden imellom eller behold bare én måned.",
            da: "Vælg den mellemliggende måned, eller behold kun én måned.",
            pl: "Zaznacz środkowy miesiąc lub zostaw tylko jeden."
          };
          h += '<p role="alert" class="ee-err" id="ee-month-error">' + (fixMonths[LANG] || fixMonths.fr) + "</p>";
        }
        h += '<div class="ee-months">';
        var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1);
        for (var n = 0; n < 12; n++) {
          var key = d.getFullYear() + "-" + (d.getMonth() + 1);
          h += '<button type="button" class="ee-month" data-month="' + key + '" aria-pressed="' + (S.months.indexOf(key) > -1) + '"><b>' + MONTHS[d.getMonth()] + "</b><span>" + d.getFullYear() + "</span></button>";
          d.setMonth(d.getMonth() + 1);
        }
        h += "</div>";
      } else {
        var min = localDay();
        h += '<div class="ee-dates"><label>' + t("Départ") + '<input type="date" id="ee-from" min="' + min + '" value="' + S.from + '" aria-describedby="ee-date-error"></label>' +
          '<label>' + t("Retour") + '<input type="date" id="ee-to" min="' + (S.from >= min ? S.from : min) + '" value="' + S.to + '" aria-describedby="ee-date-error"></label></div>' +
          '<p class="ee-err" id="ee-date-error" role="alert"' + (datesInvalid() ? "" : " hidden") + ">" + t("Vérifiez que le départ est à venir et que le retour n’est pas avant le départ.") + "</p>";
      }
      return h;
    },
    duration: function () {
      var o = [["3-5", t("3 à 5 jours"), t("Un petit aperçu")], ["6-9", t("6 à 9 jours"), t("Une bonne semaine")], ["10-14", t("10 à 14 jours"), t("Le grand voyage")], ["15+", t("15 jours et plus"), t("L'expédition complète")]];
      return head(t("Combien de temps souhaitez-vous partir ?"), null, false) + '<div class="ee-options ee-options--2">' +
        o.map(function (x) { return opt("duration", x[0], x[1], x[2], "cal", S.duration === x[0], x[0] === "10-14"); }).join("") + "</div>" + RECO;
    },
    highlights: function () {
      var keys = S.dest.length ? S.dest : ["malaisie"];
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
    done: function () {
      loadPhoneLibrary();
      var rows = recap().map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
      var c = ccInfo(), bad = S.waTouched && !phoneOK();
      var opts = CC.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === S.cc ? " selected" : "") + ">" + esc((regionNames ? regionNames.of(x[0]) : x[0]) + " +" + x[2]) + "</option>"; }).join("");
      return '<div class="ee-done">' +
        '<h2 class="ee-done__title">' + t("Dernière étape : où vous envoyer votre itinéraire ?") + "</h2>" +
        '<p class="ee-done__text">' + t("Nous vous répondons en français sur WhatsApp avec un itinéraire sur mesure et gratuit.") + "</p>" +
        '<div class="ee-contact"><div class="ee-contact__field"><label for="ee-wa">' + t("Votre numéro WhatsApp") + "</label>" +
        '<div class="ee-phone"><select id="ee-cc" aria-label="' + t("Indicatif du pays") + '">' + opts + "</select>" +
        '<input id="ee-wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + c[3] + '" value="' + esc(S.wa) + '" required aria-describedby="ee-wa-err ee-phone-help"' + (bad ? ' aria-invalid="true"' : "") + "></div>" +
        '<p class="ee-small" id="ee-phone-help">' + t("Vous pouvez aussi saisir votre numéro international avec +.") + '</p>' +
        '<p class="ee-err" id="ee-wa-err" role="alert"' + (bad ? "" : " hidden") + ">" + t("Numéro incomplet. Exemple :") + " " + c[3] + "</p></div>" +
        '<label class="ee-contact__field"><span>' + t("Votre e-mail") + " <em>" + t("(facultatif)") + "</em></span>" +
        '<input id="ee-email" type="email" autocomplete="email" placeholder="' + t("vous@exemple.fr") + '" value="' + esc(S.email) + '"></label></div>' +
        '<button class="btn btn--filled btn--lg ee-send" type="submit"' + (phoneOK() ? "" : " disabled") + '><span class="btn__label">' + t("Recevoir mon itinéraire sur WhatsApp") + "</span></button>" +
        '<p class="ee-err" id="ee-save-error" role="alert"' + (saveFailed ? "" : " hidden") + ">" + t("L’enregistrement a échoué. Vos réponses sont conservées ici. Réessayez ou contactez-nous directement.") + '</p>' +
        '<p class="ee-small"><a href="' + esc(mailURL()) + '">' + t("Envoyez-nous votre demande par e-mail") + '</a> · <a href="' + esc(waURL()) + '" target="_blank" rel="noopener">' + t("Ouvrir WhatsApp") + '</a></p>' +
        '<p class="ee-small"><a href="' + esc(document.querySelector('a[data-sv-privacy]')?.getAttribute("href") || "/protection-des-donnees-personnelles/") + '">' + t("Protection des données personnelles") + '</a></p>' +
        '<details class="ee-recap-wrap"><summary>' + t("Voir le récapitulatif de ma demande") + '</summary><dl class="ee-recap">' + rows + "</dl></details>" +
        '<button type="button" class="ee-link" data-back>' + t("Modifier mes réponses") + "</button></div>";
    },
    sent: function () {
      return '<div class="ee-done ee-sent"><svg class="ee-done__icon" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 49l12 12 25-26" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<h2 class="ee-done__title" tabindex="-1">' + t("Votre demande est enregistrée.") + "</h2>" +
        '<p class="ee-done__text">' + t("Nous vous écrivons sur WhatsApp au numéro") + " <b>" + esc(parsedPhone().formatInternational()) + "</b>.</p>" +
        '<a class="btn btn--filled btn--lg ee-send" href="' + esc(waURL()) + '" target="_blank" rel="noopener"><span class="btn__label">' + t("Ouvrir WhatsApp") + "</span></a>" +
        '<p class="ee-small">' + t("Pour ouvrir la conversation, utilisez ce bouton. Le message reste à envoyer dans WhatsApp.") + "</p>" +
        '<p class="ee-small">' + t("Pas de WhatsApp sur cet appareil ?") + ' <a href="' + esc(mailURL()) + '">' + t("Envoyez-nous votre demande par e-mail") + "</a></p>" +
        "</div>";
    }
  };

  function recap() {
    var trav = S.adults + " " + (S.adults > 1 ? t("adultes") : t("adulte")) +
      (S.children ? ", " + S.children + " " + (S.children > 1 ? t("enfants") : t("enfant")) : "") +
      (S.babies ? ", " + S.babies + " " + (S.babies > 1 ? t("bébés") : t("bébé")) : "");
    var when;
    if (S.dateMode === "cal" && S.from) when = t("du ") + fmt(S.from) + (S.to ? t(" au ") + fmt(S.to) : "");
    else if (S.months.length) when = S.months.slice().sort(function (a, b) { return monthNumber(a) - monthNumber(b); })
      .map(function (k) { var p = k.split("-"); return MONTHS_LONG[p[1] - 1] + " " + p[0]; }).join(", ");
    else when = t("Dates flexibles");
    var DUR = { "3-5": t("3 à 5 jours"), "6-9": t("6 à 9 jours"), "10-14": t("10 à 14 jours"), "15+": t("15 jours et plus") };
    var days = exactDays();
    return [[t("Destination"), destLabel()], [t("Voyageurs"), trav], [t("Quand"), when], [t("Durée"), days ? days + (days === 1 ? t(" jour") : t(" jours")) : DUR[S.duration] || "—"],
            [t("Envies"), S.dunno && !S.highlights.length ? t("Conseillez-moi") : S.highlights.join(", ") || "—"],
            [t("Budget"), S.budget || "—"]];
  }
  function fmt(iso) { return new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(iso)); }

  function localDay() {
    var now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function datesInvalid() { return Boolean((S.from && S.from < localDay()) || (S.from && S.to && S.to < S.from)); }
  function exactDays() { return S.dateMode === "cal" && S.from && S.to && !datesInvalid() ? (Date.parse(S.to) - Date.parse(S.from)) / 86400000 + 1 : 0; }

  function valid() {
    switch (STEPS[i]) {
      case "destination": return S.dest.length >= (chooseCombination ? 2 : 1);
      case "dates": return S.dateMode === "flex" ? consecutive(S.months) : Boolean(S.from && !datesInvalid());
      case "duration": return !!S.duration;
      case "highlights": return S.dunno || S.highlights.length > 0;
      case "budget": return !!S.budget;
      case "done": return phoneOK();
      default: return true;
    }
  }

  function render() {
    var step = STEPS[i];
    if (render.lastStep !== step && step !== "sent") {
      render.lastStep = step;
      track("quiz_step_viewed", { step: step });
    }
    if (step === "travelers") loadPhoneLibrary();
    var fresh = render.last !== step; // le fondu ne joue qu'au changement d'écran
    render.last = step;
    body.innerHTML = '<div class="ee__step' + (fresh ? " ee__step--in" : "") + '">' + R[step]() + "</div>";
    if (fresh) body.scrollTop = 0;
    var questions = STEPS.length - 2;
    bar.style.width = Math.min(100, Math.round((Math.min(i, questions) + 1) / (questions + 1) * 100)) + "%";
    back.disabled = i === 0;
    next.disabled = !valid();
    var nav = document.getElementById("ee-nav");
    nav.hidden = step === "done" || step === "sent";
    next.querySelector(".btn__label").textContent = t("Suivant");
    var country = mainDest();
    var c = COUNTRIES[country];
    if (mobilePhoto) {
      var mobileURL = "/assets/img/mobile-heroes/quiz-" + country + "-w560.avif";
      if (mobilePhoto.getAttribute("srcset") !== mobileURL) mobilePhoto.srcset = mobileURL;
    }
    if (photo.getAttribute("src") !== c.photo) photo.src = c.photo;
    vtitle.textContent = S.dest.length ? t("Votre voyage – ") + destLabel() : t("Votre voyage sur mesure");
    if (i > 0) preloadHighlights();
    var first = body.querySelector(step === "sent" ? "h2" : "button:not(:disabled), input:not(:disabled), select:not(:disabled)");
    if (render.focus && first) first.focus({ preventScroll: true });
    render.focus = true;
  }

  // Photos de l'étape « Qu'aimeriez-vous voir ? » chargées dès le choix du pays (elles apparaissaient avec un temps de retard)
  var preloaded = {};
  function preloadHighlights() {
    (S.dest.length ? S.dest : []).concat(["malaisie"]).forEach(function (d) {
      (HIGHLIGHTS[d] || []).forEach(function (x) { if (!preloaded[x[1]]) { preloaded[x[1]] = 1; new Image().src = x[1]; } });
    });
  }

  function monthNumber(k) { var p = k.split("-"); return p[0] * 12 + (p[1] - 1); }
  function consecutive(list) {
    var idx = list.map(monthNumber).sort(function (a, b) { return a - b; });
    for (var k = 1; k < idx.length; k++) if (idx[k] !== idx[k - 1] + 1) return false;
    return true;
  }

  function messageLines() {
    var lines = [t("Bonjour Selamat Voyage ! Voici ma demande d’itinéraire sur mesure."), ""];
    recap().forEach(function (r) { lines.push("• " + r[0] + " : " + r[1]); });
    lines.push("", t("Merci !"));
    return lines;
  }
  function waURL() { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(messageLines().join("\n")); }
  function mailURL() {
    var lines = messageLines();
    return "mailto:selamatvoyage@gmail.com?subject=" + encodeURIComponent(t("Ma demande d’itinéraire")) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  async function saveRequest() {
    if (submitting) return;
    submitting = true;
    saveFailed = false;
    var button = body.querySelector(".ee-send");
    var feedback = document.getElementById("ee-save-error");
    var label = button.querySelector(".btn__label");
    var idle = label.textContent;
    var fields = body.querySelectorAll(".ee-contact input, .ee-contact select");
    fields.forEach(function (field) { field.disabled = true; });
    body.setAttribute("aria-busy", "true");
    button.disabled = true;
    feedback.hidden = true;
    label.textContent = t("Envoi…");
    var answers = {};
    recap().forEach(function (r) { answers[r[0]] = r[1]; });
    try {
      var payload = { whatsapp: parsedPhone().number, email: S.email.trim(), answers: answers, source: location.pathname,
        from: S.dateMode === "cal" ? S.from : "", to: S.dateMode === "cal" ? S.to : "" };
      var draft = JSON.stringify(payload);
      if (!lastSubmission || lastSubmission.draft !== draft) {
        lastSubmission = { draft: draft, id: crypto.randomUUID() };
      }
      track("lead_submit_attempt");
      var r = await fetch("/api/lead/", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.assign(payload, { requestId: lastSubmission.id, measurement: window.SVMeasurement?.context() })) });
      if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    } catch (err) {
      saveFailed = true;
      feedback.hidden = false;
      label.textContent = idle;
      track("lead_save_failed", {});
      return;
    } finally {
      submitting = false;
      fields.forEach(function (field) { field.disabled = false; });
      body.removeAttribute("aria-busy");
      button.disabled = !phoneOK();
    }
    i = STEPS.indexOf("sent");
    render();
    if (revealShortStep()) return;
    var box = host || document.getElementById("ee");
    if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: "smooth" });
  }

  // ---------- interactions ----------
  body.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (submitting) return;
    if (b.hasAttribute("data-back")) { i = 0; render(); return; }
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
    // À la borne, la commande activée devient indisponible. Garder le clavier sur le même compteur.
    if (again && again.disabled && b.dataset.count) {
      again = again.closest(".ee-counter__ctrl").querySelector("button:not(:disabled)");
    }
    if (again && !again.disabled) again.focus({ preventScroll: true });
  });
  // Un écran court ne doit pas revenir sur le bandeau et la photo à chaque étape.
  function revealShortStep() {
    if (host || !matchMedia("(max-width: 904px) and (max-height: 600px)").matches) return false;
    var motion = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    body.scrollIntoView({ block: "start", behavior: motion });
    return true;
  }

  // État du numéro : bouton d'envoi actif seulement si le numéro est complet ; message d'aide affiché après la saisie
  // (en quittant le champ ou en essayant d'envoyer), et retiré dès que le numéro devient valide.
  function phoneState(show) {
    var ok = phoneOK(), send = body.querySelector(".ee-send"), err = document.getElementById("ee-wa-err"), inp = document.getElementById("ee-wa");
    if (send && send.tagName === "BUTTON") send.disabled = submitting || !ok;
    if (show && S.wa.trim()) S.waTouched = true;
    if (err) err.hidden = ok || !S.waTouched;
    if (inp) { if (!ok && S.waTouched) inp.setAttribute("aria-invalid", "true"); else inp.removeAttribute("aria-invalid"); }
  }
  body.addEventListener("focusout", function (e) { if (e.target.id === "ee-wa") phoneState(true); });
  body.addEventListener("focusin", function (e) { if (e.target.id === "ee-wa") loadPhoneLibrary(); });
  function updateDates(target) {
    if (target.id === "ee-from") {
      S.from = target.value;
      document.getElementById("ee-to").min = S.from >= localDay() ? S.from : localDay();
    } else if (target.id === "ee-to") {
      S.to = target.value;
    } else {
      return;
    }
    document.getElementById("ee-date-error").hidden = !datesInvalid();
    next.disabled = !valid();
  }
  body.addEventListener("change", function (e) {
    if (e.target.id === "ee-cc") {
      S.cc = e.target.value;
      var inp = document.getElementById("ee-wa"), err = document.getElementById("ee-wa-err");
      if (inp) inp.placeholder = ccInfo()[3];
      if (err) err.textContent = t("Numéro incomplet. Exemple :") + " " + ccInfo()[3];
      phoneState(false);
    }
    updateDates(e.target);
  });
  body.addEventListener("input", function (e) {
    if (e.target.id === "ee-wa") { S.wa = e.target.value; phoneState(false); }
    if (e.target.id === "ee-email") { S.email = e.target.value; }
    updateDates(e.target);
  });
  document.getElementById("ee").addEventListener("submit", function (e) {
    e.preventDefault();
    if (STEPS[i] === "sent") return;
    if (!valid()) {
      if (STEPS[i] === "done") { S.waTouched = true; phoneState(true); var inp = document.getElementById("ee-wa"); if (inp) inp.focus(); }
      return;
    }
    if (STEPS[i] === "done") {
      if (!document.getElementById("ee-email").reportValidity()) return;
      saveRequest();
      return;
    }
    trackStart();
    track("quiz_answered", { step: STEPS[i], step_index: i + 1 });
    i += STEPS[i] === "dates" && exactDays() ? 2 : 1;
    render();
    if (revealShortStep()) return;
    if (!host) window.scrollTo({ top: 0, behavior: "smooth" });
    else if (document.getElementById("ee").getBoundingClientRect().top < 0) document.getElementById("ee").scrollIntoView({ behavior: "smooth" });
  });
  back.addEventListener("click", function () {
    if (i === 0) return;
    i -= STEPS[i] === "highlights" && exactDays() ? 2 : 1;
    render();
    revealShortStep();
  });

  // Sur les pages avec la section, les liens « Je planifie mon voyage » (/planifier/…) y mènent directement,
  // avec le pays du lien coché (?dest=…).
  if (host) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href*="' + (window.SV_PLAN || "/planifier/") + '"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      e.preventDefault();
      var q = new URL(a.href, location.href).searchParams;
      var d = selectedCountries(q.get("dest"));
      if (d.length && i === 0) { S.dest = d; S.highlights = []; chooseCombination = q.get("dest") === "combine"; }
      ["adults", "children", "babies"].forEach(function (k) {
        var n = Number.parseInt(q.get(k), 10);
        if (!Number.isNaN(n)) S[k] = Math.max(k === "adults" ? 1 : 0, Math.min(12, n));
      });
      render.focus = true;
      render();
      var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      host.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
    });
  }

  // Sur mobile, la carte autonome est en display:contents (sans boîte à observer).
  var fab = document.querySelector(".wa-fab"), sticky = document.querySelector("[data-tsticky]");
  var region = host || document.querySelector(".ee-page main") || document.getElementById("ee");
  if ((fab || sticky) && region && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (fab) fab.classList.toggle("wa-fab--away", visible);
      if (sticky) sticky.classList.toggle("tsticky--quiz", visible);
    }).observe(region);
  }

  render.focus = false;
  render();
})();
