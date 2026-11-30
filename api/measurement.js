const { capture, clientEvents, hasConsent, properties } = require("./_measurement");

module.exports = async function measurement(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).end();
  if (req.headers["sec-fetch-site"] && req.headers["sec-fetch-site"] !== "same-origin") return res.status(403).end();
  if (!hasConsent(req)) return res.status(204).end();
  const { event, context } = req.body || {};
  if (!clientEvents.has(event) || !properties(context)) return res.status(400).end();
  return res.status(await capture(event, context) ? 202 : 503).end();
};
