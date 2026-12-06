const { randomUUID } = require("node:crypto");
const { pages, projectToken } = require("./_measurement_config.json");

const locales = new Set("fr en es de it nl pt pl sv da nb".split(" "));
const sources = new Set("direct google bing facebook instagram tiktok newsletter partner referral other qa".split(" "));
const media = new Set("none organic cpc paid_social social email referral other".split(" "));
const steps = new Set("destination travelers dates duration highlights budget done".split(" "));
const positions = new Set("header footer floating sticky hero content confirmation".split(" "));
const channels = new Set("quiz whatsapp email".split(" "));
const clientEvents = new Set(["page_viewed", "quote_cta_clicked", "quiz_started", "quiz_step_viewed",
  "quiz_answered", "lead_submit_attempt", "lead_save_failed", "whatsapp_click", "email_click"]);

function hasConsent(req) {
  return String(req.headers.cookie || "").split(";").some(cookie => cookie.trim() === "sv_measurement=yes");
}

function properties(input) {
  if (!input || typeof input.page !== "string" || !Object.hasOwn(pages, input.page) || !locales.has(input.locale)) return null;
  const { id, type } = pages[input.page];
  const excursion = typeof input.excursion === "string" && Object.hasOwn(pages, input.excursion) && pages[input.excursion].type === "excursion"
    ? pages[input.excursion].id : null;
  return {
    content_id: id,
    page_type: type,
    locale: input.locale,
    device: input.device === "mobile" ? "mobile" : "desktop",
    campaign_source: sources.has(input.source) ? input.source : "other",
    campaign_medium: media.has(input.medium) ? input.medium : "other",
    campaign_tag: input.campaign === "tagged" ? "tagged" : "none",
    excursion_id: excursion,
    contacted: input.contacted === true,
    started_quiz: input.started === true,
    channel: channels.has(input.channel) ? input.channel : null,
    position: positions.has(input.position) ? input.position : null,
    step: steps.has(input.step) ? input.step : null,
    test_traffic: input.source === "qa",
    $geoip_disable: true,
  };
}

async function capture(event, input) {
  const data = properties(input);
  if (!data) return false;
  const uuid = randomUUID();
  const journeyId = typeof input.journeyId === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.journeyId) ? input.journeyId : uuid;
  const timestamp = new Date().toISOString();
  try {
    const response = await fetch("https://eu.i.posthog.com/i/v1/analytics/events", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.POSTHOG_PROJECT_TOKEN || projectToken}`,
        "Content-Type": "application/json",
        "PostHog-Sdk-Info": "selamat-measurement/1.0.0",
        "PostHog-Attempt": "1",
        "PostHog-Request-Id": randomUUID(),
        "PostHog-Request-Timestamp": timestamp,
      },
      signal: AbortSignal.timeout(2000),
      body: JSON.stringify({ created_at: timestamp, batch: [{
        event, uuid, distinct_id: journeyId, timestamp, options: { process_person_profile: false }, properties: data,
      }] }),
    });
    if (!response.ok) return false;
    const received = await response.json();
    return ["ok", "warning"].includes(received.results?.[uuid]?.result);
  } catch {
    return false;
  }
}

module.exports = { capture, clientEvents, hasConsent, properties };
