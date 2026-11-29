// Demande du questionnaire « Je planifie mon voyage » (fonction serveur Vercel : POST /api/lead).
//
// Reçoit { whatsapp, email, answers, source } du questionnaire, puis :
//   1. l'enregistre sur le VPS (PostgreSQL, base « selamat », table « leads ») via le service HTTPS
//      selamat-leads (voir selamat-tools/vps/selamat_leads.py), protégé par un jeton ;
//   2. envoie la notification Discord « Nouveau lead ! » si DISCORD_WEBHOOK_URL est défini.
//
// Variables d'environnement Vercel :
//   LEADS_TOKEN          jeton partagé avec le VPS (contenu de /etc/selamat-leads/token) — obligatoire
//   LEADS_ENDPOINT       facultatif, par défaut https://demo.novalyagency.com/selamat-leads/lead
//   DISCORD_WEBHOOK_URL  facultatif (déjà présent pour l'ancien site)

const ENDPOINT = process.env.LEADS_ENDPOINT || "https://demo.novalyagency.com/selamat-leads/lead";
const PHONE_RE = /^\+?[0-9 ().-]{6,24}$/;
const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,253}\.[a-z]{2,}$/i;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isDate(value) {
  if (typeof value !== "string" || !ISO_DATE.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch (_) { return {}; }
  }
  return {};
}

function formatAnswers(answers) {
  const rows = Object.entries(answers || {}).map(([k, v]) => `${k} : ${Array.isArray(v) ? v.join(", ") : v}`);
  return (rows.join("\n") || "Aucune").slice(0, 1000);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }
  const body = readBody(req);
  const whatsapp = String(body.whatsapp || "").trim();
  const email = String(body.email || "").trim();
  if (body.website) return res.status(200).json({ ok: true }); // champ piège anti-robots
  if (!PHONE_RE.test(whatsapp)) return res.status(400).json({ ok: false, error: "whatsapp" });
  if (email && !EMAIL_RE.test(email)) return res.status(400).json({ ok: false, error: "email" });
  if ((body.from && !isDate(body.from)) ||
      (body.to && (!isDate(body.to) || !body.from || body.to < body.from))) {
    return res.status(400).json({ ok: false, error: "dates" });
  }
  const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
  const source = String(body.source || "").slice(0, 200);

  const token = process.env.LEADS_TOKEN;
  if (!token) {
    console.error("lead: LEADS_TOKEN manquant");
    return res.status(500).json({ ok: false, error: "config" });
  }

  let saved = false;
  try {
    const r = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ whatsapp, email: email || null, answers, source }),
    });
    saved = r.ok && (await r.json()).ok === true;
    if (!saved) console.error("lead: enregistrement VPS non confirmé", r.status);
  } catch (err) {
    console.error("lead: VPS injoignable", err && err.message);
  }

  if (process.env.DISCORD_WEBHOOK_URL) {
    try {
      await fetch(process.env.DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [{
            title: saved ? "🚀 Nouveau lead !" : "🚀 Nouveau lead ! (⚠️ non enregistré en base)",
            color: 0x0e7c86,
            fields: [
              { name: "📱 WhatsApp", value: whatsapp, inline: true },
              { name: "📧 Email", value: email || "Non renseigné", inline: true },
              { name: "📋 Réponses", value: formatAnswers(answers), inline: false },
              { name: "📄 Page", value: source || "—", inline: false },
            ],
            timestamp: new Date().toISOString(),
          }],
        }),
      });
    } catch (err) {
      console.error("lead: Discord injoignable", err && err.message);
    }
  }

  return saved ? res.status(200).json({ ok: true }) : res.status(502).json({ ok: false, error: "storage" });
};
