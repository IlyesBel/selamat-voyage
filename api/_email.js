// Modèle de l'e-mail de bienvenue de la newsletter (utilisé par api/newsletter.js).
// Le nom commence par « _ » : Vercel n'en fait pas une adresse publique.
// Écrit en tableaux avec styles en ligne (seule mise en page fiable dans Gmail, Outlook, Apple Mail) ;
// images en JPG/PNG (Outlook ne lit pas le WebP), servies par le site : assets/img/email/ (make_email_images.py).

const SITE = "https://www.selamatvoyage.com";
const IMG = SITE + "/assets/img/email/";
const TEAL = "#0e7c86";
const INK = "#1d1d1b";
const MUTED = "#5b615c";
const BG = "#f1efe9";
const WA = "https://wa.me/33756893198?text=" + encodeURIComponent("Bonjour, je viens de m'inscrire à la newsletter et je prépare un voyage !");

const DESTS = [
  ["Malaisie", "Notre spécialité : îles, jungle de Bornéo, plantations de thé", "malaisie.jpg", "/asie/malaisie/"],
  ["Vietnam", "Boucle de Ha Giang, baie d'Halong, Hội An", "vietnam.jpg", "/asie/vietnam/"],
  ["Thaïlande", "Îles, plages et street food", "thailande.jpg", "/asie/thailande/"],
];

function button(href, label, bg, color) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto"><tr>
<td align="center" bgcolor="${bg}" style="border-radius:999px;background:${bg}">
<a href="${href}" target="_blank" style="display:inline-block;padding:15px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;line-height:20px;color:${color};text-decoration:none;border-radius:999px">${label}</a>
</td></tr></table>`;
}

function destCard([name, sub, img, path]) {
  return `<td class="col" width="33.33%" valign="top" style="padding:0 6px">
<a href="${SITE}${path}" target="_blank" style="text-decoration:none;color:${INK}">
<img src="${IMG}${img}" width="176" alt="${name}" style="display:block;width:100%;max-width:176px;height:auto;border:0;border-radius:12px">
<p style="margin:10px 0 2px;font-family:Georgia,'Times New Roman',serif;font-size:19px;line-height:24px;color:${INK}">${name}</p>
<p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:${MUTED}">${sub}</p>
<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;font-weight:bold;color:${TEAL}">Découvrir →</p>
</a></td>`;
}

function perk(text) {
  return `<tr><td width="28" valign="top" style="padding:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:22px;color:${TEAL};font-weight:bold">✓</td>
<td valign="top" style="padding:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:${INK}">${text}</td></tr>`;
}

function welcomeEmail() {
  return `<!DOCTYPE html>
<html lang="fr" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light only">
<title>Bienvenue chez Selamat Voyage</title>
<style>
  body { margin:0; padding:0; background:${BG}; }
  a { color:${TEAL}; }
  @media (max-width: 620px) {
    .wrap { width:100% !important; }
    .pad { padding-left:20px !important; padding-right:20px !important; }
    .col { display:block !important; width:100% !important; padding:0 0 22px !important; }
    .col img { max-width:100% !important; }
    .h1 { font-size:28px !important; line-height:34px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${BG}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BG}">Merci pour votre inscription ! Nos idées de voyage en Malaisie, au Vietnam et en Thaïlande arrivent bientôt.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BG}" style="background:${BG}">
<tr><td align="center" style="padding:28px 12px">

<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">

  <!-- logo -->
  <tr><td align="center" style="padding:0 0 20px">
    <a href="${SITE}" target="_blank"><img src="${IMG}logo.png" width="150" alt="Selamat Voyage" style="display:block;width:150px;height:auto;border:0"></a>
  </td></tr>

  <!-- carte principale -->
  <tr><td bgcolor="#ffffff" style="background:#ffffff;border-radius:20px;overflow:hidden">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">

      <tr><td><img src="${IMG}hero.jpg" width="600" alt="Village sur pilotis et eaux turquoise à Semporna, Bornéo" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:20px 20px 0 0"></td></tr>

      <tr><td class="pad" style="padding:34px 44px 8px">
        <p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${TEAL}">Bienvenue à bord</p>
        <h1 class="h1" style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:38px;font-weight:normal;color:${INK}">Merci, vous faites désormais partie du voyage&nbsp;!</h1>
        <p style="margin:0 0 22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:${MUTED}">
          Nous sommes une équipe française installée en Malaisie depuis 4 ans. De temps en temps, vous recevrez nos meilleures idées
          de voyage en Asie du Sud-Est, testées par nous, sur place.</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
          ${perk("<b>Nos excursions coups de cœur</b>, testées par l'équipe")}
          ${perk("<b>Des idées d'itinéraires</b> en Malaisie, au Vietnam et en Thaïlande")}
          ${perk("<b>Les conseils pratiques</b> pour partir au bon moment")}
        </table>
      </td></tr>

      <tr><td class="pad" align="center" style="padding:14px 44px 34px">
        ${button(SITE + "/planifier/", "Je planifie mon voyage →", TEAL, "#ffffff")}
        <p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:${MUTED}">Gratuit · réponse par un expert en quelques minutes</p>
      </td></tr>

      <tr><td class="pad" style="padding:0 38px"><div style="height:1px;line-height:1px;background:#e7e4dc">&nbsp;</div></td></tr>

      <tr><td class="pad" style="padding:30px 38px 10px">
        <h2 style="margin:0 0 18px;padding:0 6px;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:30px;font-weight:normal;color:${INK}">Nos destinations</h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          ${DESTS.map(destCard).join("\n")}
        </tr></table>
      </td></tr>

      <tr><td class="pad" style="padding:20px 44px 36px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef7f7" style="background:#eef7f7;border-radius:16px">
          <tr><td align="center" style="padding:26px 24px">
            <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:21px;line-height:27px;color:${INK}">Un projet de voyage&nbsp;?</p>
            <p style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:${MUTED}">Écrivez-nous, nous vous répondons en français en quelques minutes.</p>
            ${button(WA, "Nous écrire sur WhatsApp", "#25d366", "#073b1c")}
          </td></tr>
        </table>
      </td></tr>

    </table>
  </td></tr>

  <!-- pied -->
  <tr><td align="center" style="padding:26px 24px 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:${MUTED}">
    <a href="${SITE}" target="_blank" style="color:${TEAL};font-weight:bold;text-decoration:none">selamatvoyage.com</a>
    &nbsp;·&nbsp;
    <a href="https://www.instagram.com/selamatvoyage/" target="_blank" style="color:${TEAL};font-weight:bold;text-decoration:none">Instagram</a>
    &nbsp;·&nbsp;
    <a href="${WA}" target="_blank" style="color:${TEAL};font-weight:bold;text-decoration:none">WhatsApp</a>
  </td></tr>
  <tr><td align="center" style="padding:6px 24px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#8a8f8a">
    Vous recevez cet e-mail car vous vous êtes inscrit(e) à la newsletter sur selamatvoyage.com.<br>
    <a href="mailto:selamatvoyage@gmail.com?subject=D%C3%A9sinscription%20newsletter" style="color:#8a8f8a">Se désinscrire</a>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;
}

module.exports = { welcomeEmail };
