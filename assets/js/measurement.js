(function () {
  "use strict";

  const labels = {
    fr: ["Statistiques du site", "Autoriser", "Refuser", "Mesurer la navigation et les prises de contact avec PostHog."],
    en: ["Site analytics", "Allow", "Decline", "Measure browsing and contact actions with PostHog."],
    es: ["Estadísticas del sitio", "Permitir", "Rechazar", "Medir la navegación y los contactos con PostHog."],
    de: ["Website-Statistik", "Erlauben", "Ablehnen", "Navigation und Kontaktaktionen mit PostHog messen."],
    it: ["Statistiche del sito", "Consenti", "Rifiuta", "Misurare la navigazione e le richieste di contatto con PostHog."],
    nl: ["Websitestatistieken", "Toestaan", "Weigeren", "Navigatie en contactacties meten met PostHog."],
    pt: ["Estatísticas do site", "Permitir", "Recusar", "Medir a navegação e os contactos com o PostHog."],
    pl: ["Statystyki witryny", "Zezwól", "Odrzuć", "Mierzenie nawigacji i prób kontaktu za pomocą PostHog."],
    sv: ["Webbplatsstatistik", "Tillåt", "Avböj", "Mät navigering och kontaktåtgärder med PostHog."],
    da: ["Webstatistik", "Tillad", "Afvis", "Mål navigation og kontakt med PostHog."],
    nb: ["Nettstedstatistikk", "Tillat", "Avslå", "Mål navigasjon og kontakt med PostHog."],
  };
  const page = document.querySelector('link[hreflang="fr"]')?.getAttribute("href");
  if (!page) return;
  const path = new URL(page, location.origin).pathname;
  const locale = document.documentElement.lang;
  const copy = labels[locale] || labels.fr;
  const key = "sv_measurement_journey";
  const cookie = () => document.cookie.match(/(?:^|;\s*)sv_measurement=(yes|no)(?:;|$)/)?.[1];
  const sources = new Set("google bing facebook instagram tiktok newsletter partner qa".split(" "));
  const media = { organic: "organic", cpc: "cpc", ppc: "cpc", paid_social: "paid_social", social: "social", email: "email", referral: "referral" };
  let journey = {};
  let viewed = false;

  function readJourney() {
    try { return JSON.parse(sessionStorage.getItem(key) || "{}"); }
    catch { return {}; }
  }

  function store() {
    try { sessionStorage.setItem(key, JSON.stringify(journey)); } catch {}
  }

  function context(fields = {}) {
    if (cookie() !== "yes") return undefined;
    return {
      page: path, locale, device: matchMedia("(max-width: 599px)").matches ? "mobile" : "desktop",
      source: journey.source, medium: journey.medium, campaign: journey.campaign,
      excursion: journey.excursion, contacted: journey.contacted === true, started: journey.started === true,
      channel: fields.channel, position: fields.position, step: fields.step,
    };
  }

  function track(event, fields) {
    if (cookie() !== "yes") return;
    if (event === "quiz_started") {
      journey.started = true;
      journey.contacted = true;
    }
    if (["quote_cta_clicked", "whatsapp_click", "email_click"].includes(event)) journey.contacted = true;
    store();
    fetch("/api/measurement/", {
      method: "POST", credentials: "same-origin", referrerPolicy: "no-referrer", keepalive: true,
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({ event, context: context(fields) }),
    }).catch(() => {});
  }

  function start() {
    journey = readJourney();
    const query = new URLSearchParams(location.search);
    if (!journey.source || query.has("utm_source") || query.has("utm_campaign") || query.has("utm_medium")) {
      journey = {};
      const incoming = query.get("utm_source")?.toLowerCase();
      const host = document.referrer ? new URL(document.referrer).hostname : "";
      const external = host && host !== location.hostname && host !== "selamatvoyage.com";
      const campaignMedium = query.get("utm_medium")?.toLowerCase();
      journey.source = incoming ? (sources.has(incoming) ? incoming : "other") : external ? "referral" : "direct";
      journey.medium = campaignMedium ? (Object.hasOwn(media, campaignMedium) ? media[campaignMedium] : "other") : external ? "referral" : "none";
      journey.campaign = query.has("utm_campaign") ? "tagged" : "none";
    }
    if (document.querySelector(".tmosaic__main")) journey.excursion = path;
    if (!viewed) {
      viewed = true;
      track("page_viewed");
    }
  }

  function button(label, action) {
    const node = document.createElement("button");
    node.type = "button";
    node.textContent = label;
    node.addEventListener("click", action);
    return node;
  }

  const style = document.createElement("style");
  style.textContent = ".sv-measurement{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;background:#edf5ef;color:#173b33;padding:.55rem 1rem;font:inherit}.sv-measurement[hidden]{display:none}.sv-measurement p{flex:1 1 14rem;margin:0;font-size:.85rem}.sv-measurement button,.sv-measurement-settings{background:#fff;color:#173b33;border:1px solid #47736a;border-radius:.35rem;padding:.4rem .65rem;font:inherit;font-size:.83rem;cursor:pointer}.sv-measurement-settings{margin:.5rem 1rem}";
  document.head.append(style);
  const panel = document.createElement("aside");
  panel.className = "sv-measurement";
  panel.setAttribute("aria-label", copy[0]);
  panel.hidden = Boolean(cookie());
  const description = document.createElement("p");
  description.textContent = copy[3];
  const privacy = document.querySelector("a[data-sv-privacy]");
  if (privacy) {
    description.append(" ");
    const link = document.createElement("a");
    link.href = privacy.getAttribute("href");
    link.textContent = privacy.textContent.trim();
    description.append(link);
  }

  function choose(choice) {
    document.cookie = `sv_measurement=${choice}; Path=/; Max-Age=15552000; SameSite=Lax; Secure`;
    const restoreFocus = document.activeElement?.closest(".sv-measurement");
    panel.hidden = true;
    if (restoreFocus) settings.focus({ preventScroll: true });
    if (choice === "yes") start();
    else {
      journey = {};
      viewed = false;
      try { sessionStorage.removeItem(key); } catch {}
    }
  }

  const accept = button(copy[1], () => choose("yes"));
  const decline = button(copy[2], () => choose("no"));
  accept.dataset.svMeasurementAccept = "";
  decline.dataset.svMeasurementDecline = "";
  panel.append(description, accept, decline);
  document.querySelector("main")?.before(panel);
  const settings = button(copy[0], () => {
    panel.hidden = false;
    accept.focus();
  });
  settings.className = "sv-measurement-settings";
  const footer = document.querySelector("footer");
  if (footer) footer.prepend(settings);
  else document.body.append(settings);

  function position(anchor) {
    if (anchor.closest(".ee-sent")) return "confirmation";
    if (anchor.closest(".wa-fab")) return "floating";
    if (anchor.closest(".tsticky")) return "sticky";
    if (anchor.closest("header,#mobile-menu")) return "header";
    if (anchor.closest("footer")) return "footer";
    if (anchor.closest(".hcta,.chero,.mhero,.tcardhead")) return "hero";
    return "content";
  }

  const plans = new Set(["/planifier/", "/en/plan/", "/es/planificar/", "/de/planen/", "/it/pianifica/",
    "/nl/plannen/", "/pt/planear/", "/pl/zaplanuj/", "/sv/planera/", "/da/planlaeg/", "/no/planlegg/"]);
  document.addEventListener("click", event => {
    const anchor = event.target.closest?.("a[href]");
    if (!anchor || cookie() !== "yes") return;
    const url = new URL(anchor.href);
    const channel = url.hostname === "wa.me" ? "whatsapp" : url.protocol === "mailto:" ? "email" :
      (url.origin === location.origin && plans.has(url.pathname)) ? "quiz" : null;
    if (!channel) return;
    const fields = { channel, position: position(anchor) };
    if (channel === "quiz" || anchor.closest(".tcardhead__cta,.tprice__row,.tsticky")) track("quote_cta_clicked", fields);
    if (channel !== "quiz") track(channel === "whatsapp" ? "whatsapp_click" : "email_click", fields);
  }, true);

  window.SVMeasurement = { context, track };
  if (cookie() === "yes") start();
})();
