const { createHmac, randomUUID } = require("node:crypto");

async function notifyOpenBot({ requestId, whatsapp, email, answers, source, from, to }) {
  const url = process.env.OPENBOT_QUIZ_WEBHOOK_URL;
  const secret = process.env.OPENBOT_QUIZ_WEBHOOK_SECRET;
  if (!url && !secret) return;
  if (!url || !secret) {
    console.error("lead: configuration OpenBot incomplète");
    return;
  }

  const occurredAt = new Date().toISOString();
  const deliveryId = requestId || randomUUID();
  const body = JSON.stringify({
    type: "selamat.quiz.submitted",
    occurredAt,
    data: { date: occurredAt, whatsapp, email: email || null, answers, source, from: from || null, to: to || null },
  });

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = createHmac("sha256", secret).update(`${timestamp}.${deliveryId}.${body}`).digest("hex");
    try {
      const response = await fetch(url, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(2000),
        headers: {
          "content-type": "application/json",
          "x-openbot-timestamp": String(timestamp),
          "x-openbot-delivery-id": deliveryId,
          "x-openbot-signature": `sha256=${signature}`,
        },
        body,
      });
      if (response.status === 200 || response.status === 202) return;
      if (attempt === 0 && (response.status === 429 || response.status >= 500)) continue;
      console.error("lead: notification OpenBot non confirmée", response.status);
      return;
    } catch {
      if (attempt === 1) console.error("lead: notification OpenBot injoignable");
    }
  }
}

module.exports = { notifyOpenBot };
