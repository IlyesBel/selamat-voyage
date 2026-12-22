// Inscription à la newsletter Selamat Voyage (fonction serveur Vercel : POST /api/newsletter).
//
// Le formulaire de l'accueil envoie { email, consent, website, lang } en JSON (lang = langue de la page). La fonction :
//   1. vérifie l'adresse, le consentement et le champ piège anti-robots (« website » doit rester vide) ;
//   2. ajoute l'adresse aux contacts Resend (POST /contacts ; Resend n'utilise plus d'« audiences » depuis fin 2025) ;
//   3. envoie un e-mail de bienvenue dans la langue de la page si NEWSLETTER_FROM est défini.
//
// Variables d'environnement à définir dans Vercel (Settings > Environment Variables), jamais dans le code :
//   RESEND_API_KEY      clé API Resend (re_...)
//   RESEND_SEGMENT_ID   facultatif : identifiant d'un segment Resend où ranger les inscrits
//   NEWSLETTER_FROM     expéditeur de l'e-mail de bienvenue, ex. "Selamat Voyage <bonjour@selamatvoyage.com>"
//                       (domaine vérifié dans Resend) ; sans cette variable, pas d'e-mail de bienvenue.

const RESEND = "https://api.resend.com";
const EMAIL_RE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,253}\.[a-z]{2,}$/i;

const { welcomeEmail, welcomeSubject } = require("./_email.js");

async function resend(path, body, key) {
  const r = await fetch(RESEND + path, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data = null;
  try { data = await r.json(); } catch (_) { /* réponse vide */ }
  return { status: r.status, ok: r.ok, data };
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch (_) { return {}; }
  }
  return {};
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }

  const body = readBody(req);
  const email = String(body.email || "").trim().toLowerCase();

  // Robot : le champ piège est rempli. On répond « ok » sans rien faire.
  if (body.website) return res.status(200).json({ ok: true });

  if (!EMAIL_RE.test(email) || email.length > 254) return res.status(400).json({ ok: false, error: "email" });
  if (body.consent !== true) return res.status(400).json({ ok: false, error: "consent" });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("newsletter: RESEND_API_KEY manquant");
    return res.status(500).json({ ok: false, error: "config" });
  }

  try {
    const payload = { email, unsubscribed: false };
    if (process.env.RESEND_SEGMENT_ID) payload.segments = [{ id: process.env.RESEND_SEGMENT_ID }];
    const contact = await resend("/contacts", payload, key);
    // Déjà inscrit : on considère que c'est un succès.
    const already = contact.status === 409 || /already/i.test(JSON.stringify(contact.data || ""));
    if (!contact.ok && !already) {
      console.error("newsletter: ajout du contact refusé", contact.status, contact.data && contact.data.message);
      return res.status(502).json({ ok: false, error: "provider" });
    }

    const from = process.env.NEWSLETTER_FROM;
    if (from && !already) {
      // Le contact est déjà inscrit. Une coupure lors de l’envoi facultatif ne doit pas
      // annuler en apparence cette inscription ou inciter à la soumettre une seconde fois.
      try {
        const mail = await resend("/emails", {
          from, to: [email], subject: welcomeSubject(body.lang), html: welcomeEmail(body.lang),
        }, key);
        if (!mail.ok) console.error("newsletter: e-mail de bienvenue non envoyé", mail.status);
      } catch (_) {
        console.error("newsletter: envoi de bienvenue interrompu après inscription");
      }
    }
    return res.status(200).json({ ok: true, already });
  } catch (err) {
    console.error("newsletter: erreur", err && err.message);
    return res.status(502).json({ ok: false, error: "provider" });
  }
};
