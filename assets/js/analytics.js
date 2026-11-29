/* Mesure d'audience PostHog, comme sur l'ancien site : sans cookie ni stockage local (persistence « memory »), donc
   pas de bandeau de consentement ; pas d'enregistrement de session. Compte les pages vues, les étapes du questionnaire
   (planifier.js) et les clics vers WhatsApp.
   La clé « phc_… » est publique par conception (elle est faite pour être dans le navigateur).
   Vitesse (28/11/2026) : la librairie PostHog (~130 Ko) n'est téléchargée qu'une fois la page chargée et le navigateur
   libre ; les appels faits avant (posthog.capture) sont mis en file d'attente puis envoyés. Sondages et « dead clicks »
   désactivés (fichiers supplémentaires inutiles). Les robots et outils de test (Lighthouse, PageSpeed, navigateurs
   automatisés) ne sont pas comptés. */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js";var ins=function(){(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r)},later=function(){window.requestIdleCallback?requestIdleCallback(ins,{timeout:4000}):setTimeout(ins,1500)};"complete"===t.readyState?later():window.addEventListener("load",later);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
/* Origine de la visite (28/11/2026) : retenue pour la durée de la visite seulement (sessionStorage, effacé à la fermeture
   de l'onglet ; aucun cookie) pour savoir d'où vient chaque demande du questionnaire : paramètres UTM des liens de
   campagne, site d'où arrive le visiteur, navigateur intégré d'Instagram ou de Facebook, première page vue. */
(function () {
  try {
    var q = new URLSearchParams(location.search), ua = navigator.userAgent || "", a = JSON.parse(sessionStorage.getItem("sv_attr") || "null");
    var fresh = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].some(function (k) { return q.get(k); });
    var ref = "";
    try { ref = document.referrer ? new URL(document.referrer).hostname : ""; } catch (e) { /* adresse illisible */ }
    if (!a || fresh) {
      a = { landing: location.pathname, ref: ref && ref.indexOf("selamatvoyage.com") < 0 ? ref : "" };
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { if (q.get(k)) a[k] = q.get(k).slice(0, 60); });
      if (q.get("fbclid")) a.utm_source = a.utm_source || (/instagram/i.test(ua) ? "instagram" : "facebook");
      a.app = /Instagram/i.test(ua) ? "instagram" : /FBAN|FBAV|FB_IAB/i.test(ua) ? "facebook" : /TikTok|BytedanceWebview/i.test(ua) ? "tiktok" : "";
      sessionStorage.setItem("sv_attr", JSON.stringify(a));
    }
    window.SV_ATTR = a;
  } catch (e) { /* stockage bloqué (navigation privée stricte) : pas d'origine */ }
})();
(function () {
  var ua = navigator.userAgent || "";
  var robot = navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|pagespeed|headless|gtmetrix|pingdom|preview/i.test(ua);
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || robot) return;
  posthog.init("phc_yoxFjTGhtYdag4P8GiFKSpkgCMcxKaMnQSbUSVLHmLmv", {
    api_host: "https://eu.i.posthog.com",
    persistence: "memory",
    person_profiles: "identified_only",
    disable_session_recording: true,
    disable_surveys: true,
    capture_dead_clicks: false
  });
  // l'origine de la visite accompagne chaque événement (y compris sur les pages suivantes, où l'adresse n'a plus d'UTM)
  var o = window.SV_ATTR;
  if (o) posthog.register({ visit_source: o.utm_source || o.app || o.ref || "direct", visit_campaign: o.utm_campaign || null,
                            visit_medium: o.utm_medium || null, visit_landing: o.landing, in_app_browser: o.app || null });
  // Clics vers WhatsApp (principal moyen de contact) : où sur la page, jamais le contenu du message.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    var zone = a.closest("header, footer, section, aside, nav");
    posthog.capture("whatsapp_click", {
      zone: zone ? (zone.id || (zone.className || "").toString().split(" ")[0] || zone.tagName.toLowerCase()) : "page",
      label: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 60)
    });
  }, true);
})();
