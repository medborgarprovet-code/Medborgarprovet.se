/**
 * Patch dist/index.html after single-page export so Google gets a real description
 * instead of "You need to enable JavaScript to run this app."
 */
const fs = require('fs');
const path = require('path');

const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const TITLE = 'Medborgarprovet – Studiematerial för medborgarskapsprovet';
const DESCRIPTION =
  'Komplett studiematerial, quiz och juridisk rådgivning för att klara svenska medborgarskapsprovet. På svenska, arabiska, engelska och fler språk.';
const SITE_URL = 'https://medborgarprovet.se';

const NOSCRIPT = `<main style="max-width:720px;margin:2rem auto;padding:0 1.5rem;font-family:system-ui,-apple-system,sans-serif;color:#0f172a;line-height:1.6">
<h1 style="font-size:1.75rem;font-weight:700;margin:0 0 0.75rem">Medborgarprovet</h1>
<p style="margin:0 0 1rem;color:#475569">${DESCRIPTION}</p>
<nav style="font-size:0.9375rem">
<a href="/landing">Startsida</a> ·
<a href="/om-medborgarskapsprovet">Om medborgarskapsprovet</a> ·
<a href="/om-oss">Om oss</a>
</nav>
</main>`;

const META = `
    <meta name="description" content="${DESCRIPTION}" />
    <meta name="robots" content="index, follow" />
    <meta property="og:title" content="${TITLE}" />
    <meta property="og:description" content="${DESCRIPTION}" />
    <meta property="og:url" content="${SITE_URL}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Medborgarprovet" />
    <meta property="og:locale" content="sv_SE" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${TITLE}" />
    <meta name="twitter:description" content="${DESCRIPTION}" />
    <link rel="canonical" href="${SITE_URL}" />`;

if (!fs.existsSync(INDEX)) {
  console.error('[patch-index-seo] dist/index.html not found');
  process.exit(1);
}

let html = fs.readFileSync(INDEX, 'utf8');

html = html.replace(/<html lang="en">/, '<html lang="sv">');
html = html.replace(/<title>Medborgarprovet<\/title>/, `<title>${TITLE}</title>${META}`);
html = html.replace(
  /<noscript>[\s\S]*?<\/noscript>/,
  `<noscript>${NOSCRIPT}</noscript>`,
);

fs.writeFileSync(INDEX, html);
console.log('[patch-index-seo] Updated dist/index.html');
