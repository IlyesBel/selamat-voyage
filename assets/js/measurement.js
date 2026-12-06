(function () {
  "use strict";

  const labels = {
    fr: ["Autoriser", "Refuser"],
    en: ["Allow", "Decline"],
    es: ["Permitir", "Rechazar"],
    de: ["Erlauben", "Ablehnen"],
    it: ["Consenti", "Rifiuta"],
    nl: ["Toestaan", "Weigeren"],
    pt: ["Permitir", "Recusar"],
    pl: ["Zezwól", "Odrzuć"],
    sv: ["Tillåt", "Avböj"],
    da: ["Tillad", "Afvis"],
    nb: ["Tillat", "Avslå"],
  };
  const page = document.querySelector('link[hreflang="fr"]')?.getAttribute("href");
  if (!page) return;
  const path = new URL(page, location.origin).pathname;
  const locale = document.documentElement.lang;
  const preferences = document.querySelector("#statistics-privacy");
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
      journeyId: journey.id, page: path, locale, device: matchMedia("(max-width: 599px)").matches ? "mobile" : "desktop",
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
    const previous = document.referrer ? new URL(document.referrer) : null;
    const incomingPage = preferences && previous?.origin === location.origin && !journey.source ? previous : null;
    const query = incomingPage?.searchParams || new URLSearchParams(location.search);
    if (!journey.source || query.has("utm_source") || query.has("utm_campaign") || query.has("utm_medium")) {
      journey = {};
      const incoming = query.get("utm_source")?.toLowerCase();
      const host = previous?.hostname;
      const external = host && host !== location.hostname && host !== "selamatvoyage.com";
      const campaignMedium = query.get("utm_medium")?.toLowerCase();
      journey.source = incoming ? (sources.has(incoming) ? incoming : "other") : external ? "referral" : "direct";
      journey.medium = campaignMedium ? (Object.hasOwn(media, campaignMedium) ? media[campaignMedium] : "other") : external ? "referral" : "none";
      journey.campaign = query.has("utm_campaign") ? "tagged" : "none";
    }
    // Random per consented tab journey; never use a contact or lead identifier.
    if (!journey.id) journey.id = crypto.randomUUID();
    if (document.querySelector(".tmosaic__main")) journey.excursion = path;
    if (!viewed) {
      viewed = true;
      track("page_viewed");
    }
  }

  if (preferences) {
    const [allow, decline] = labels[locale] || labels.fr;
    const controls = document.createElement("div");
    controls.className = "sv-measurement-controls";
    const style = document.createElement("style");
    style.textContent = ".sv-measurement-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin-block:1rem}.sv-measurement-controls button{border:1px solid #47736a;border-radius:.35rem;background:#fff;color:#173b33;padding:.65rem .9rem;font:inherit;cursor:pointer}.sv-measurement-controls button[aria-pressed=true]{background:#173b33;color:#fff}.sv-measurement-controls button:focus-visible{outline:2px solid #173b33;outline-offset:3px}";
    document.head.append(style);

    function button(label, choice) {
      const node = document.createElement("button");
      node.type = "button";
      node.textContent = label;
      node.setAttribute("aria-pressed", String(cookie() === choice));
      node.addEventListener("click", () => {
        document.cookie = `sv_measurement=${choice}; Path=/; Max-Age=15552000; SameSite=Lax; Secure`;
        const saved = cookie();
        accept.setAttribute("aria-pressed", String(saved === "yes"));
        refuse.setAttribute("aria-pressed", String(saved === "no"));
        if (saved === "yes") start();
        else {
          journey = {};
          viewed = false;
          try { sessionStorage.removeItem(key); } catch {}
        }
      });
      return node;
    }

    const accept = button(allow, "yes");
    const refuse = button(decline, "no");
    accept.dataset.svMeasurementAccept = "";
    refuse.dataset.svMeasurementDecline = "";
    controls.append(accept, refuse);
    preferences.append(controls);
  }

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
  function contactClick(event) {
    if (event.type === "auxclick" && event.button !== 1) return;
    const anchor = event.target.closest?.("a[href]");
    if (!anchor || cookie() !== "yes") return;
    const url = new URL(anchor.href);
    const channel = url.hostname === "wa.me" ? "whatsapp" : url.protocol === "mailto:" ? "email" :
      (url.origin === location.origin && plans.has(url.pathname)) ? "quiz" : null;
    if (!channel) return;
    const fields = { channel, position: position(anchor) };
    if (channel === "quiz" || anchor.closest(".tcardhead__cta,.tprice__row,.tsticky")) track("quote_cta_clicked", fields);
    if (channel !== "quiz") track(channel === "whatsapp" ? "whatsapp_click" : "email_click", fields);
  }
  document.addEventListener("click", contactClick, true);
  document.addEventListener("auxclick", contactClick, true);

  window.SVMeasurement = { context, track };
  if (cookie() === "yes") start();
})();
