// Modèle de l'e-mail de bienvenue de la newsletter (utilisé par api/newsletter.js), en 11 langues :
// welcomeEmail(lang) et welcomeSubject(lang), lang = code de la page où la personne s'est inscrite (fr par défaut).
// Le nom commence par « _ » : Vercel n'en fait pas une adresse publique.
// Écrit en tableaux avec styles en ligne (seule mise en page fiable dans Gmail, Outlook, Apple Mail) ;
// images en JPG/PNG (Outlook ne lit pas le WebP), servies par le site : assets/img/email/ (make_email_images.py).
// Les adresses des pages traduites suivent selamat-tools/i18n/slugs.json.

const SITE = "https://www.selamatvoyage.com";
const IMG = SITE + "/assets/img/email/";
const TEAL = "#0e7c86";
const INK = "#1d1d1b";
const MUTED = "#5b615c";
const BG = "#f1efe9";
const WA_BASE = "https://wa.me/33761076318?text=";
const WA_EN = "Hello Selamat Voyage, I've just subscribed to the newsletter and I'm planning a trip!";

// [planifier, Malaisie, Vietnam, Thaïlande] dans chaque langue
const PATHS = {
  fr: ["/planifier/", "/asie/malaisie/", "/asie/vietnam/", "/asie/thailande/"],
  en: ["/en/plan/", "/en/asia/malaysia/", "/en/asia/vietnam/", "/en/asia/thailand/"],
  es: ["/es/planificar/", "/es/asia/malasia/", "/es/asia/vietnam/", "/es/asia/tailandia/"],
  de: ["/de/planen/", "/de/asien/malaysia/", "/de/asien/vietnam/", "/de/asien/thailand/"],
  it: ["/it/pianifica/", "/it/asia/malesia/", "/it/asia/vietnam/", "/it/asia/thailandia/"],
  nl: ["/nl/plannen/", "/nl/azie/maleisie/", "/nl/azie/vietnam/", "/nl/azie/thailand/"],
  pt: ["/pt/planear/", "/pt/asia/malasia/", "/pt/asia/vietname/", "/pt/asia/tailandia/"],
  pl: ["/pl/zaplanuj/", "/pl/azja/malezja/", "/pl/azja/wietnam/", "/pl/azja/tajlandia/"],
  sv: ["/sv/planera/", "/sv/asien/malaysia/", "/sv/asien/vietnam/", "/sv/asien/thailand/"],
  da: ["/da/planlaeg/", "/da/asien/malaysia/", "/da/asien/vietnam/", "/da/asien/thailand/"],
  no: ["/no/planlegg/", "/no/asia/malaysia/", "/no/asia/vietnam/", "/no/asia/thailand/"],
};

const T = {
  fr: {
    subject: "Bienvenue chez Selamat Voyage 🌴", title: "Bienvenue chez Selamat Voyage",
    pre: "Merci pour votre inscription ! Nos idées de voyage en Malaisie, au Vietnam et en Thaïlande arrivent bientôt.",
    heroAlt: "Village sur pilotis et eaux turquoise à Semporna, Bornéo", eyebrow: "Bienvenue à bord",
    h1: "Merci, vous faites désormais partie du voyage&nbsp;!",
    intro: "Nous sommes une équipe française installée en Malaisie depuis 4 ans. De temps en temps, vous recevrez nos meilleures idées de voyage en Asie du Sud-Est, testées par nous, sur place.",
    perks: ["<b>Nos excursions coups de cœur</b>, testées par l'équipe", "<b>Des idées d'itinéraires</b> en Malaisie, au Vietnam et en Thaïlande", "<b>Les conseils pratiques</b> pour partir au bon moment"],
    cta: "Je planifie mon voyage →", ctaNote: "Gratuit · réponse par un expert en quelques minutes",
    destsTitle: "Nos destinations", discover: "Découvrir →",
    dests: [["Malaisie", "Notre spécialité : îles, jungle de Bornéo, plantations de thé"], ["Vietnam", "Boucle de Ha Giang, baie d'Halong, Hội An"], ["Thaïlande", "Îles, plages et street food"]],
    projTitle: "Un projet de voyage&nbsp;?", projText: "Écrivez-nous, nous vous répondons en français en quelques minutes.",
    waBtn: "Nous écrire sur WhatsApp", why: "Vous recevez cet e-mail car vous vous êtes inscrit(e) à la newsletter sur selamatvoyage.com.",
    unsub: "Se désinscrire", unsubSubject: "Désinscription newsletter",
    wa: "Bonjour, je viens de m'inscrire à la newsletter et je prépare un voyage !",
  },
  en: {
    subject: "Welcome to Selamat Voyage 🌴", title: "Welcome to Selamat Voyage",
    pre: "Thanks for signing up! Our travel ideas for Malaysia, Vietnam and Thailand are on their way.",
    heroAlt: "Stilt village and turquoise water in Semporna, Borneo", eyebrow: "Welcome aboard",
    h1: "Thank you, you're now part of the journey!",
    intro: "We're a French team that has been living in Malaysia for 4 years. From time to time, you'll receive our best travel ideas for Southeast Asia, tested by us on the ground.",
    perks: ["<b>Our favourite excursions</b>, tested by the team", "<b>Itinerary ideas</b> in Malaysia, Vietnam and Thailand", "<b>Practical tips</b> to travel at the right time"],
    cta: "Plan my trip →", ctaNote: "Free · an expert replies within minutes",
    destsTitle: "Our destinations", discover: "Discover →",
    dests: [["Malaysia", "Our speciality: islands, Borneo jungle, tea plantations"], ["Vietnam", "Ha Giang loop, Halong Bay, Hội An"], ["Thailand", "Islands, beaches and street food"]],
    projTitle: "Planning a trip?", projText: "Message us: we reply in English within minutes.",
    waBtn: "Message us on WhatsApp", why: "You're receiving this e-mail because you signed up to the newsletter on selamatvoyage.com.",
    unsub: "Unsubscribe", unsubSubject: "Unsubscribe newsletter",
  },
  es: {
    subject: "Bienvenido a Selamat Voyage 🌴", title: "Bienvenido a Selamat Voyage",
    pre: "¡Gracias por suscribirte! Pronto llegarán nuestras ideas de viaje por Malasia, Vietnam y Tailandia.",
    heroAlt: "Pueblo sobre pilotes y aguas turquesas en Semporna, Borneo", eyebrow: "Bienvenido a bordo",
    h1: "¡Gracias, ya formas parte del viaje!",
    intro: "Somos un equipo francés instalado en Malasia desde hace 4 años. De vez en cuando recibirás nuestras mejores ideas de viaje por el Sudeste Asiático, probadas por nosotros sobre el terreno.",
    perks: ["<b>Nuestras excursiones favoritas</b>, probadas por el equipo", "<b>Ideas de itinerarios</b> por Malasia, Vietnam y Tailandia", "<b>Consejos prácticos</b> para viajar en el mejor momento"],
    cta: "Planifico mi viaje →", ctaNote: "Gratis · un experto responde en pocos minutos",
    destsTitle: "Nuestros destinos", discover: "Descubrir →",
    dests: [["Malasia", "Nuestra especialidad: islas, selva de Borneo, plantaciones de té"], ["Vietnam", "Circuito de Ha Giang, bahía de Ha Long, Hội An"], ["Tailandia", "Islas, playas y comida callejera"]],
    projTitle: "¿Tienes un proyecto de viaje?", projText: "Escríbenos: respondemos en inglés en pocos minutos.",
    waBtn: "Escríbenos por WhatsApp", why: "Recibes este correo porque te suscribiste a la newsletter en selamatvoyage.com.",
    unsub: "Darse de baja", unsubSubject: "Unsubscribe newsletter",
  },
  de: {
    subject: "Willkommen bei Selamat Voyage 🌴", title: "Willkommen bei Selamat Voyage",
    pre: "Danke für Ihre Anmeldung! Unsere Reiseideen für Malaysia, Vietnam und Thailand kommen bald.",
    heroAlt: "Pfahldorf und türkisfarbenes Wasser in Semporna, Borneo", eyebrow: "Willkommen an Bord",
    h1: "Danke, Sie reisen ab jetzt mit uns!",
    intro: "Wir sind ein französisches Team, das seit 4 Jahren in Malaysia lebt. Von Zeit zu Zeit erhalten Sie unsere besten Reiseideen für Südostasien, von uns vor Ort getestet.",
    perks: ["<b>Unsere Lieblingsausflüge</b>, vom Team getestet", "<b>Routenideen</b> für Malaysia, Vietnam und Thailand", "<b>Praktische Tipps</b>, um zur richtigen Zeit zu reisen"],
    cta: "Meine Reise planen →", ctaNote: "Kostenlos · Antwort von einem Experten in wenigen Minuten",
    destsTitle: "Unsere Reiseziele", discover: "Entdecken →",
    dests: [["Malaysia", "Unsere Spezialität: Inseln, Dschungel auf Borneo, Teeplantagen"], ["Vietnam", "Ha-Giang-Schleife, Halong-Bucht, Hội An"], ["Thailand", "Inseln, Strände und Streetfood"]],
    projTitle: "Eine Reise geplant?", projText: "Schreiben Sie uns: Wir antworten auf Englisch in wenigen Minuten.",
    waBtn: "Auf WhatsApp schreiben", why: "Sie erhalten diese E-Mail, weil Sie sich auf selamatvoyage.com für den Newsletter angemeldet haben.",
    unsub: "Abmelden", unsubSubject: "Unsubscribe newsletter",
  },
  it: {
    subject: "Benvenuto in Selamat Voyage 🌴", title: "Benvenuto in Selamat Voyage",
    pre: "Grazie per l'iscrizione! Le nostre idee di viaggio in Malesia, Vietnam e Thailandia arriveranno presto.",
    heroAlt: "Villaggio su palafitte e acque turchesi a Semporna, Borneo", eyebrow: "Benvenuto a bordo",
    h1: "Grazie, ora fai parte del viaggio!",
    intro: "Siamo un team francese che vive in Malesia da 4 anni. Di tanto in tanto riceverai le nostre migliori idee di viaggio nel Sud-est asiatico, provate da noi sul posto.",
    perks: ["<b>Le nostre escursioni preferite</b>, provate dal team", "<b>Idee di itinerari</b> in Malesia, Vietnam e Thailandia", "<b>Consigli pratici</b> per partire nel momento giusto"],
    cta: "Pianifico il mio viaggio →", ctaNote: "Gratis · un esperto risponde in pochi minuti",
    destsTitle: "Le nostre destinazioni", discover: "Scopri →",
    dests: [["Malesia", "La nostra specialità: isole, giungla del Borneo, piantagioni di tè"], ["Vietnam", "Circuito di Ha Giang, baia di Ha Long, Hội An"], ["Thailandia", "Isole, spiagge e street food"]],
    projTitle: "Un progetto di viaggio?", projText: "Scrivici: rispondiamo in inglese in pochi minuti.",
    waBtn: "Scrivici su WhatsApp", why: "Ricevi questa e-mail perché ti sei iscritto alla newsletter su selamatvoyage.com.",
    unsub: "Annulla l'iscrizione", unsubSubject: "Unsubscribe newsletter",
  },
  nl: {
    subject: "Welkom bij Selamat Voyage 🌴", title: "Welkom bij Selamat Voyage",
    pre: "Bedankt voor uw inschrijving! Onze reisideeën voor Maleisië, Vietnam en Thailand komen eraan.",
    heroAlt: "Paalwoningen en turquoise water in Semporna, Borneo", eyebrow: "Welkom aan boord",
    h1: "Bedankt, u reist voortaan met ons mee!",
    intro: "Wij zijn een Frans team dat al 4 jaar in Maleisië woont. Af en toe ontvangt u onze beste reisideeën voor Zuidoost-Azië, door ons ter plaatse getest.",
    perks: ["<b>Onze favoriete excursies</b>, getest door het team", "<b>Ideeën voor reisroutes</b> in Maleisië, Vietnam en Thailand", "<b>Praktische tips</b> om op het juiste moment te reizen"],
    cta: "Mijn reis plannen →", ctaNote: "Gratis · antwoord van een expert binnen enkele minuten",
    destsTitle: "Onze bestemmingen", discover: "Ontdekken →",
    dests: [["Maleisië", "Onze specialiteit: eilanden, jungle van Borneo, theeplantages"], ["Vietnam", "Ha Giang-loop, Halongbaai, Hội An"], ["Thailand", "Eilanden, stranden en streetfood"]],
    projTitle: "Reisplannen?", projText: "Stuur ons een bericht: we antwoorden in het Engels binnen enkele minuten.",
    waBtn: "Stuur ons een WhatsApp", why: "U ontvangt deze e-mail omdat u zich op selamatvoyage.com hebt ingeschreven voor de nieuwsbrief.",
    unsub: "Uitschrijven", unsubSubject: "Unsubscribe newsletter",
  },
  pt: {
    subject: "Bem-vindo à Selamat Voyage 🌴", title: "Bem-vindo à Selamat Voyage",
    pre: "Obrigado pela inscrição! As nossas ideias de viagem na Malásia, no Vietname e na Tailândia chegam em breve.",
    heroAlt: "Aldeia sobre estacas e águas turquesa em Semporna, Bornéu", eyebrow: "Bem-vindo a bordo",
    h1: "Obrigado, agora faz parte da viagem!",
    intro: "Somos uma equipa francesa a viver na Malásia há 4 anos. De vez em quando, vai receber as nossas melhores ideias de viagem no Sudeste Asiático, testadas por nós no terreno.",
    perks: ["<b>As nossas excursões favoritas</b>, testadas pela equipa", "<b>Ideias de itinerários</b> na Malásia, no Vietname e na Tailândia", "<b>Conselhos práticos</b> para viajar na altura certa"],
    cta: "Planear a minha viagem →", ctaNote: "Grátis · resposta de um especialista em poucos minutos",
    destsTitle: "Os nossos destinos", discover: "Descobrir →",
    dests: [["Malásia", "A nossa especialidade: ilhas, selva do Bornéu, plantações de chá"], ["Vietname", "Circuito de Ha Giang, baía de Ha Long, Hội An"], ["Tailândia", "Ilhas, praias e comida de rua"]],
    projTitle: "Um projeto de viagem?", projText: "Escreva-nos: respondemos em inglês em poucos minutos.",
    waBtn: "Escreva-nos no WhatsApp", why: "Recebe este e-mail porque se inscreveu na newsletter em selamatvoyage.com.",
    unsub: "Cancelar subscrição", unsubSubject: "Unsubscribe newsletter",
  },
  pl: {
    subject: "Witamy w Selamat Voyage 🌴", title: "Witamy w Selamat Voyage",
    pre: "Dziękujemy za zapis! Nasze pomysły na podróże po Malezji, Wietnamie i Tajlandii już wkrótce.",
    heroAlt: "Wioska na palach i turkusowa woda w Semporna na Borneo", eyebrow: "Witamy na pokładzie",
    h1: "Dziękujemy, od teraz podróżujesz z nami!",
    intro: "Jesteśmy francuskim zespołem, który od 4 lat mieszka w Malezji. Od czasu do czasu otrzymasz nasze najlepsze pomysły na podróże po Azji Południowo-Wschodniej, sprawdzone przez nas na miejscu.",
    perks: ["<b>Nasze ulubione wycieczki</b>, sprawdzone przez zespół", "<b>Pomysły na trasy</b> po Malezji, Wietnamie i Tajlandii", "<b>Praktyczne porady</b>, by wyjechać we właściwym czasie"],
    cta: "Planuję podróż →", ctaNote: "Bezpłatnie · odpowiedź eksperta w kilka minut",
    destsTitle: "Nasze kierunki", discover: "Odkryj →",
    dests: [["Malezja", "Nasza specjalność: wyspy, dżungla Borneo, plantacje herbaty"], ["Wietnam", "Pętla Ha Giang, zatoka Ha Long, Hội An"], ["Tajlandia", "Wyspy, plaże i street food"]],
    projTitle: "Planujesz podróż?", projText: "Napisz do nas: odpowiadamy po angielsku w kilka minut.",
    waBtn: "Napisz na WhatsAppie", why: "Otrzymujesz tę wiadomość, ponieważ zapisałeś się do newslettera na selamatvoyage.com.",
    unsub: "Wypisz się", unsubSubject: "Unsubscribe newsletter",
  },
  sv: {
    subject: "Välkommen till Selamat Voyage 🌴", title: "Välkommen till Selamat Voyage",
    pre: "Tack för din anmälan! Våra reseidéer för Malaysia, Vietnam och Thailand kommer snart.",
    heroAlt: "Pålbyggd by och turkost vatten i Semporna, Borneo", eyebrow: "Välkommen ombord",
    h1: "Tack, nu är du med på resan!",
    intro: "Vi är ett franskt team som har bott i Malaysia i 4 år. Då och då får du våra bästa reseidéer för Sydostasien, testade av oss på plats.",
    perks: ["<b>Våra favoritutflykter</b>, testade av teamet", "<b>Idéer till resplaner</b> i Malaysia, Vietnam och Thailand", "<b>Praktiska tips</b> för att resa vid rätt tidpunkt"],
    cta: "Planera min resa →", ctaNote: "Gratis · svar från en expert inom några minuter",
    destsTitle: "Våra resmål", discover: "Upptäck →",
    dests: [["Malaysia", "Vår specialitet: öar, Borneos djungel, teplantager"], ["Vietnam", "Ha Giang-slingan, Halongbukten, Hội An"], ["Thailand", "Öar, stränder och gatumat"]],
    projTitle: "Planerar du en resa?", projText: "Skriv till oss: vi svarar på engelska inom några minuter.",
    waBtn: "Skriv till oss på WhatsApp", why: "Du får detta e-postmeddelande eftersom du anmält dig till nyhetsbrevet på selamatvoyage.com.",
    unsub: "Avregistrera", unsubSubject: "Unsubscribe newsletter",
  },
  da: {
    subject: "Velkommen til Selamat Voyage 🌴", title: "Velkommen til Selamat Voyage",
    pre: "Tak for din tilmelding! Vores rejseidéer til Malaysia, Vietnam og Thailand er på vej.",
    heroAlt: "Pælehuse og turkisblåt vand i Semporna, Borneo", eyebrow: "Velkommen om bord",
    h1: "Tak, nu er du med på rejsen!",
    intro: "Vi er et fransk team, der har boet i Malaysia i 4 år. En gang imellem modtager du vores bedste rejseidéer til Sydøstasien, testet af os på stedet.",
    perks: ["<b>Vores yndlingsudflugter</b>, testet af teamet", "<b>Idéer til rejseruter</b> i Malaysia, Vietnam og Thailand", "<b>Praktiske råd</b> til at rejse på det rette tidspunkt"],
    cta: "Planlæg min rejse →", ctaNote: "Gratis · svar fra en ekspert inden for få minutter",
    destsTitle: "Vores rejsemål", discover: "Opdag →",
    dests: [["Malaysia", "Vores speciale: øer, Borneos jungle, teplantager"], ["Vietnam", "Ha Giang-løkken, Halong-bugten, Hội An"], ["Thailand", "Øer, strande og streetfood"]],
    projTitle: "Planlægger du en rejse?", projText: "Skriv til os: vi svarer på engelsk inden for få minutter.",
    waBtn: "Skriv til os på WhatsApp", why: "Du modtager denne e-mail, fordi du har tilmeldt dig nyhedsbrevet på selamatvoyage.com.",
    unsub: "Afmeld", unsubSubject: "Unsubscribe newsletter",
  },
  no: {
    subject: "Velkommen til Selamat Voyage 🌴", title: "Velkommen til Selamat Voyage",
    pre: "Takk for påmeldingen! Reiseidéene våre for Malaysia, Vietnam og Thailand kommer snart.",
    heroAlt: "Pålebygd landsby og turkist vann i Semporna, Borneo", eyebrow: "Velkommen om bord",
    h1: "Takk, nå er du med på reisen!",
    intro: "Vi er et fransk team som har bodd i Malaysia i 4 år. Av og til får du våre beste reiseidéer for Sørøst-Asia, testet av oss på stedet.",
    perks: ["<b>Favorittutfluktene våre</b>, testet av teamet", "<b>Idéer til reiseruter</b> i Malaysia, Vietnam og Thailand", "<b>Praktiske råd</b> for å reise til riktig tid"],
    cta: "Planlegg reisen min →", ctaNote: "Gratis · svar fra en ekspert i løpet av få minutter",
    destsTitle: "Reisemålene våre", discover: "Oppdag →",
    dests: [["Malaysia", "Vår spesialitet: øyer, Borneos jungel, teplantasjer"], ["Vietnam", "Ha Giang-sløyfen, Halongbukta, Hội An"], ["Thailand", "Øyer, strender og gatemat"]],
    projTitle: "Planlegger du en reise?", projText: "Skriv til oss: vi svarer på engelsk i løpet av få minutter.",
    waBtn: "Skriv til oss på WhatsApp", why: "Du får denne e-posten fordi du har meldt deg på nyhetsbrevet på selamatvoyage.com.",
    unsub: "Meld deg av", unsubSubject: "Unsubscribe newsletter",
  },
};
const IMGS = ["malaisie.jpg", "vietnam.jpg", "thailande.jpg"];

function pickLang(lang) {
  const l = String(lang || "").toLowerCase().slice(0, 2);
  if (l === "nb" || l === "nn") return "no";
  return T[l] ? l : "fr";
}

function button(href, label, bg, color) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto"><tr>
<td align="center" bgcolor="${bg}" style="border-radius:999px;background:${bg}">
<a href="${href}" target="_blank" style="display:inline-block;padding:15px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;line-height:20px;color:${color};text-decoration:none;border-radius:999px">${label}</a>
</td></tr></table>`;
}

function destCard(name, sub, img, path, discover) {
  return `<td class="col" width="33.33%" valign="top" style="padding:0 6px">
<a href="${SITE}${path}" target="_blank" style="text-decoration:none;color:${INK}">
<img src="${IMG}${img}" width="176" alt="${name}" style="display:block;width:100%;max-width:176px;height:auto;border:0;border-radius:12px">
<p style="margin:10px 0 2px;font-family:Georgia,'Times New Roman',serif;font-size:19px;line-height:24px;color:${INK}">${name}</p>
<p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:${MUTED}">${sub}</p>
<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;font-weight:bold;color:${TEAL}">${discover}</p>
</a></td>`;
}

function perk(text) {
  return `<tr><td width="28" valign="top" style="padding:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:22px;color:${TEAL};font-weight:bold">✓</td>
<td valign="top" style="padding:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:${INK}">${text}</td></tr>`;
}

function welcomeSubject(lang) {
  return T[pickLang(lang)].subject;
}

function welcomeEmail(lang) {
  const l = pickLang(lang);
  const t = T[l];
  const P = PATHS[l];
  const WA = WA_BASE + encodeURIComponent(t.wa || WA_EN);
  const home = l === "fr" ? SITE : `${SITE}/${l}/`;
  const htmlLang = l === "no" ? "nb" : l;
  return `<!DOCTYPE html>
<html lang="${htmlLang}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light only">
<title>${t.title}</title>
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
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BG}">${t.pre}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BG}" style="background:${BG}">
<tr><td align="center" style="padding:28px 12px">

<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">

  <!-- logo -->
  <tr><td align="center" style="padding:0 0 20px">
    <a href="${home}" target="_blank"><img src="${IMG}logo.png" width="150" alt="Selamat Voyage" style="display:block;width:150px;height:auto;border:0"></a>
  </td></tr>

  <!-- carte principale -->
  <tr><td bgcolor="#ffffff" style="background:#ffffff;border-radius:20px;overflow:hidden">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">

      <tr><td><img src="${IMG}hero.jpg" width="600" alt="${t.heroAlt}" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:20px 20px 0 0"></td></tr>

      <tr><td class="pad" style="padding:34px 44px 8px">
        <p style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${TEAL}">${t.eyebrow}</p>
        <h1 class="h1" style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:32px;line-height:38px;font-weight:normal;color:${INK}">${t.h1}</h1>
        <p style="margin:0 0 22px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:${MUTED}">${t.intro}</p>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
          ${t.perks.map(perk).join("\n          ")}
        </table>
      </td></tr>

      <tr><td class="pad" align="center" style="padding:14px 44px 34px">
        ${button(SITE + P[0], t.cta, TEAL, "#ffffff")}
        <p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:18px;color:${MUTED}">${t.ctaNote}</p>
      </td></tr>

      <tr><td class="pad" style="padding:0 38px"><div style="height:1px;line-height:1px;background:#e7e4dc">&nbsp;</div></td></tr>

      <tr><td class="pad" style="padding:30px 38px 10px">
        <h2 style="margin:0 0 18px;padding:0 6px;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:30px;font-weight:normal;color:${INK}">${t.destsTitle}</h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          ${t.dests.map(([name, sub], i) => destCard(name, sub, IMGS[i], P[i + 1], t.discover)).join("\n")}
        </tr></table>
      </td></tr>

      <tr><td class="pad" style="padding:20px 44px 36px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef7f7" style="background:#eef7f7;border-radius:16px">
          <tr><td align="center" style="padding:26px 24px">
            <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:21px;line-height:27px;color:${INK}">${t.projTitle}</p>
            <p style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:${MUTED}">${t.projText}</p>
            ${button(WA, t.waBtn, "#25d366", "#073b1c")}
          </td></tr>
        </table>
      </td></tr>

    </table>
  </td></tr>

  <!-- pied -->
  <tr><td align="center" style="padding:26px 24px 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:20px;color:${MUTED}">
    <a href="${home}" target="_blank" style="color:${TEAL};font-weight:bold;text-decoration:none">selamatvoyage.com</a>
    &nbsp;·&nbsp;
    <a href="https://www.instagram.com/selamatvoyage/" target="_blank" style="color:${TEAL};font-weight:bold;text-decoration:none">Instagram</a>
    &nbsp;·&nbsp;
    <a href="${WA}" target="_blank" style="color:${TEAL};font-weight:bold;text-decoration:none">WhatsApp</a>
  </td></tr>
  <tr><td align="center" style="padding:6px 24px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#8a8f8a">
    ${t.why}<br>
    <a href="mailto:selamatvoyage@gmail.com?subject=${encodeURIComponent(t.unsubSubject)}" style="color:#8a8f8a">${t.unsub}</a>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;
}

module.exports = { welcomeEmail, welcomeSubject, LANGS: Object.keys(T) };
