const messages = require("../assets/js/not-found-copy.json");

module.exports = function notFound(req, res) {
  const requested = req.query?.lang;
  const locale = typeof requested === "string" && Object.hasOwn(messages, requested) ? requested : "fr";
  const lang = locale === "no" ? "nb" : locale;
  const home = locale === "fr" ? "/" : `/${locale}/`;
  const [title, label] = messages[locale];
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.status(404).send(`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${title} | Selamat Voyage</title>
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/css/not-found.css?v=1">
</head><body><main>
<img src="/assets/img/selamat/logo-full.webp" alt="Selamat Voyage" width="118">
<h1>${title}</h1>
<a id="not-found-home" href="${home}">${label}</a>
</main></body></html>`);
};
