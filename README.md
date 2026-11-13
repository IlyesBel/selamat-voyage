# Selamat Voyage

Site statique (pages HTML générées). Fonctions serveur Vercel dans `api/` :
- `api/lead.js` : demandes du questionnaire, enregistrées sur le VPS + notification Discord (LEADS_TOKEN, DISCORD_WEBHOOK_URL)
- `api/newsletter.js` : inscription newsletter via Resend (RESEND_API_KEY, NEWSLETTER_FROM)
