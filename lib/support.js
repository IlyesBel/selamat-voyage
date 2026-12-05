'use strict';

// Exact recap labels from planifier.js and the ten assets/js/i18n dictionaries.
const fields = [
  ['Destination', 'la destination souhaitée', 'Rejsemål|Reiseziel|Destino|Destinazione|Bestemming|Reisemål|Kierunek|Resmål'],
  ['Voyageurs', 'le nombre de voyageurs', 'Rejsende|Reisende|Travellers|Viajeros|Viaggiatori|Reizigers|Podróżni|Viajantes|Resenärer'],
  ['Quand', 'la période envisagée', 'Hvornår|Wann|When|Cuándo|Quando|Wanneer|Når|Kiedy|När'],
  ['Durée', 'la durée du séjour', 'Varighed|Dauer|Length|Duración|Durata|Duur|Varighet|Długość|Duração|Längd'],
  ['Envies', 'vos envies pour ce voyage', 'Ønsker|Wünsche|Interests|Intereses|Desideri|Wensen|Zainteresowania|Interesses|Önskemål'],
  ['Budget', 'le budget envisagé', 'Presupuesto|Budsjett|Budżet|Orçamento'],
];

function clean(input, limit) {
  if (Array.isArray(input)) input = input.slice(0, 12).filter(v => typeof v === 'string').map(v => v.slice(0, limit)).join(', ');
  if (typeof input !== 'string' && typeof input !== 'number') return '';
  const text = String(input).replace(/[\s\p{Cc}\p{Cf}]+/gu, ' ').trim();
  if (/^[-–—]*$/.test(text)) return '';
  return text.length <= limit ? text : text.slice(0, limit - 1).replace(/[\uD800-\uDBFF]$/, '') + '…';
}

function formatLead({ answers = {}, whatsapp, email, source } = {}) {
  const lines = ['Nouvelle demande de voyage'];
  for (const [label, value] of [['WhatsApp', whatsapp], ['E-mail', email], ['Page', source]]) {
    const text = clean(value, 320);
    if (text) lines.push(`${label} : ${text}`);
  }
  lines.push('', 'Récapitulatif du questionnaire');
  const missing = [];
  for (const [label, prompt, aliases] of fields) {
    const value = [label, ...aliases.split('|')].filter(k => answers && Object.hasOwn(answers, k))
      .map(k => clean(answers[k], 300)).find(Boolean);
    if (value) lines.push(`${label} : ${value}`);
    else missing.push(prompt);
  }
  if (missing.length === fields.length) lines.push('Aucune réponse renseignée.');
  if (missing.length) lines.push('', 'À préciser : ' + missing.join(' ; '));
  lines.push('', 'Brouillon interne — à relire, non envoyé', 'Bonjour, merci pour votre demande de voyage.');
  if (missing.length) lines.push(`Pourriez-vous nous préciser ${new Intl.ListFormat('fr').format(missing)} ?`);
  else lines.push('Nous avons bien reçu vos préférences de voyage.');
  return lines.join('\n');
}

async function notifySupport(lead) {
  const { SUPPORT_BOT_TOKEN: token, SUPPORT_CHAT_ID: chat, SUPPORT_THREAD_ID: thread } = process.env;
  if (!token || !/^-?[1-9]\d*$/.test(chat) || !Number.isSafeInteger(Number(chat)) ||
      !/^[1-9]\d*$/.test(thread) || !Number.isSafeInteger(Number(thread))) throw new Error('Configuration Telegram invalide');
  const response = await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(5000),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, message_thread_id: Number(thread), text: formatLead(lead), link_preview_options: { is_disabled: true } }),
  });
  if (!response.ok) throw new Error('Échec de la notification Telegram');
  const { ok, result } = await response.json();
  if (ok !== true || String(result?.chat?.id) !== chat || result?.message_thread_id !== Number(thread) ||
      !Number.isSafeInteger(result.message_id) || result.message_id <= 0) throw new Error('Notification Telegram non confirmée');
  return result.message_id;
}

module.exports = { formatLead, notifySupport };
