import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('Missing dist/index.html. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const navHtml = `
  <header>
    <nav aria-label="Huvudmeny">
      <a href="/">WSH Bygg</a>
      <a href="/tjanster">Tjänster</a>
      <a href="/tjanster/nybyggnation">Nybyggnation</a>
      <a href="/tjanster/renovering">Renovering</a>
      <a href="/tjanster/tillbyggnad">Tillbyggnad</a>
      <a href="/tjanster/takbyte">Takbyte</a>
      <a href="/tjanster/gjutning">Gjutningar</a>
      <a href="/tjanster/garage">Garage</a>
      <a href="/om-oss">Om oss</a>
      <a href="/kontakt">Kontakt</a>
      <a href="/offert">Begär offert</a>
    </nav>
  </header>
`;

const footerHtml = `
  <footer>
    <p>WSH Bygg – Lokalt byggföretag i Alfta, Ovanåkers kommun, Edsbyn, Bollnäs och hela Hälsingland.</p>
    <p>Telefon: <a href="tel:0706529936">070-652 99 36</a> | E-post: <a href="mailto:wshbygg@hotmail.com">wshbygg@hotmail.com</a></p>
  </footer>
`;

const routes = [
  {
    route: '/',
    title: 'Byggfirma i Alfta, Edsbyn & Bollnäs | WSH Bygg – Nybyggnation, Renovering, Takbyte & Gjutning',
    description:
      'WSH Bygg i Alfta utför nybyggnation, renovering, tillbyggnad, gjutning, grundarbete och takbyten i Ovanåkers kommun, Edsbyn, Bollnäs och hela Hälsingland. Kontakta oss för fri offert!',
    canonical: 'https://wshbygg.se/',
    body: `
      <main>
        <h1>WSH Bygg – Byggfirma &amp; snickare i Alfta, Edsbyn &amp; Bollnäs</h1>
        <p>Din lokala byggfirma med bas i Alfta. Vi utför tjänster inom grund &amp; gjutningar, om- &amp; tillbyggnader, takbyten, garage och nybyggnation i Ovanåkers kommun, Edsbyn, Bollnäs och hela Hälsingland.</p>
        <h2>Våra byggtjänster i Hälsingland</h2>
        <ul>
          <li><a href="/tjanster/nybyggnation">Nybyggnation</a> – Villor, fritidshus och attefallshus från grund till färdigt hem.</li>
          <li><a href="/tjanster/renovering">Renovering</a> – Hus, kök, badrum, fasader och golvbjälklag med ROT-avdrag.</li>
          <li><a href="/tjanster/tillbyggnad">Tillbyggnad</a> – Utbyggnader, uterum och nya rum anpassade efter ditt hus.</li>
          <li><a href="/tjanster/takbyte">Takbyte</a> – Kompletta takbyten med tegel, betongpannor eller plåt.</li>
          <li><a href="/tjanster/gjutning">Gjutningar</a> – Betongplattor, husgrunder, garageplattor och stödmurar.</li>
          <li><a href="/tjanster/garage">Garage</a> – Isolerade och oisolerade garage, carportar och förråd.</li>
        </ul>
        <h2>Kontakta WSH Bygg för kostnadsfri offert</h2>
        <p>Ring Robin Ehn på <a href="tel:0706529936">070-652 99 36</a> eller <a href="/offert">begär en kostnadsfri offert online</a>.</p>
      </main>
    `,
  },
  {
    route: '/tjanster',
    title: 'Våra Tjänster | WSH Bygg Alfta, Edsbyn, Bollnäs & Hälsingland',
    description:
      'Utforska våra byggtjänster: Nybyggnation, renovering, tillbyggnad, takbyte, gjutningar och garage i Alfta, Edsbyn, Bollnäs och Hälsingland.',
    canonical: 'https://wshbygg.se/tjanster',
    body: `
      <main>
        <h1>Våra byggtjänster i Alfta, Edsbyn, Bollnäs &amp; Hälsingland</h1>
        <p>WSH Bygg erbjuder kompletta hantverks- och byggnadstjänster från grundläggning till färdigt tak.</p>
        <ul>
          <li><a href="/tjanster/nybyggnation">Nybyggnation i Hälsingland</a></li>
          <li><a href="/tjanster/renovering">Renovering i Alfta, Edsbyn &amp; Bollnäs</a></li>
          <li><a href="/tjanster/tillbyggnad">Tillbyggnad &amp; utbyggnad</a></li>
          <li><a href="/tjanster/takbyte">Komplett takbyte</a></li>
          <li><a href="/tjanster/gjutning">Gjutningar &amp; betongarbeten</a></li>
          <li><a href="/tjanster/garage">Garage &amp; carportar</a></li>
        </ul>
      </main>
    `,
  },
  {
    route: '/tjanster/nybyggnation',
    title: 'Nybyggnation i Alfta, Edsbyn, Bollnäs & Hälsingland | WSH Bygg',
    description:
      'Professionell nybyggnation av villor, fritidshus och attefallshus i Alfta, Edsbyn, Bollnäs och Hälsingland. Från grund till nyckelfärdigt hem. Begär fri offert!',
    canonical: 'https://wshbygg.se/tjanster/nybyggnation',
    body: `
      <main>
        <h1>Nybyggnation i Hälsingland</h1>
        <p>Förverkliga ditt drömboende i Alfta, Edsbyn, Bollnäs och Hälsingland. WSH Bygg hjälper dig från markförberedelse och gjutning av betongplatta till stomresning, takläggning och inredningssnickeri.</p>
        <h2>Från grundläggning till nyckelfärdigt hem</h2>
        <p>Vi bygger kundanpassade villor, fritidshus och attefallshus med hållbara material anpassade för nordiskt klimat. <a href="/offert">Begär kostnadsfri offert</a>.</p>
      </main>
    `,
  },
  {
    route: '/tjanster/renovering',
    title: 'Renovering i Alfta, Edsbyn, Bollnäs & Hälsingland | WSH Bygg',
    description:
      'Professionell renovering av hus, kök, badrum och fasader i Alfta, Edsbyn, Bollnäs och Hälsingland. ROT-avdrag 30%. Begär kostnadsfri offert!',
    canonical: 'https://wshbygg.se/tjanster/renovering',
    body: `
      <main>
        <h1>Renovering i Alfta, Edsbyn, Bollnäs &amp; Hälsingland</h1>
        <p>Varsamma och gedigna renoveringar av villor, äldre trähus, kök, golvbjälklag, fasader och altaner med 30 % ROT-avdrag direkt på fakturan.</p>
        <p><a href="/offert">Begär kostnadsfri offert för din renovering</a>.</p>
      </main>
    `,
  },
  {
    route: '/tjanster/tillbyggnad',
    title: 'Tillbyggnad i Alfta, Edsbyn, Bollnäs & Hälsingland | WSH Bygg',
    description:
      'Kundanpassade tillbyggnader och utbyggnader i Alfta, Edsbyn, Bollnäs och Hälsingland. Mer boyta utan att flytta. Begär kostnadsfri offert!',
    canonical: 'https://wshbygg.se/tjanster/tillbyggnad',
    body: `
      <main>
        <h1>Tillbyggnad i Hälsingland</h1>
        <p>Behöver du mer boyta, nya sovrum eller ett isolerat uterum? WSH Bygg bygger stabila tillbyggnader och utbyggnader i Alfta, Edsbyn och Bollnäs som smälter in med ditt befintliga hus.</p>
        <p><a href="/offert">Begär kostnadsfri offert</a>.</p>
      </main>
    `,
  },
  {
    route: '/tjanster/takbyte',
    title: 'Takbyte i Alfta, Edsbyn, Bollnäs & Hälsingland | WSH Bygg',
    description:
      'Komplett takbyte med tegel, betongpannor eller plåt i Alfta, Edsbyn, Bollnäs och Hälsingland. ROT-avdrag 30%. Begär kostnadsfri offert!',
    canonical: 'https://wshbygg.se/tjanster/takbyte',
    body: `
      <main>
        <h1>Takbyte i Hälsingland</h1>
        <p>Kompletta takbyten med tegelpannor, betongpannor eller plåt i Alfta, Edsbyn, Bollnäs och hela Hälsingland. Vi byter råspont, underlagspapp, läkt och monterar taksäkerhet med 30 % ROT-avdrag.</p>
        <p><a href="/offert">Begär kostnadsfri offert på takbyte</a>.</p>
      </main>
    `,
  },
  {
    route: '/tjanster/gjutning',
    title: 'Gjutning & Betongarbeten i Alfta, Edsbyn, Bollnäs & Hälsingland | WSH Bygg',
    description:
      'Professionella betonggjutningar för husgrunder, garageplattor och stödmurar i Alfta, Edsbyn, Bollnäs och Hälsingland. Begär kostnadsfri offert!',
    canonical: 'https://wshbygg.se/tjanster/gjutning',
    body: `
      <main>
        <h1>Gjutningar &amp; betongarbeten i Hälsingland</h1>
        <p>Professionella betonggjutningar för husgrunder, garageplattor, stödmurar och maskinhallar i Alfta, Edsbyn och Bollnäs. Komplett med formsättning, cellplastisolering, golvvärme, armering och glättning.</p>
        <p><a href="/offert">Begär kostnadsfri offert på gjutning</a>.</p>
      </main>
    `,
  },
  {
    route: '/tjanster/garage',
    title: 'Garagebygge i Alfta, Edsbyn, Bollnäs & Hälsingland | WSH Bygg',
    description:
      'Nybyggnation av garage, carportar och förråd i Alfta, Edsbyn, Bollnäs och Hälsingland. Från gjuten platta till färdigt garage. Begär offert!',
    canonical: 'https://wshbygg.se/tjanster/garage',
    body: `
      <main>
        <h1>Garagebygge i Hälsingland</h1>
        <p>Vi bygger kundanpassade varmgarage, kallgarage, dubbelgarage, carportar och förråd i Alfta, Edsbyn, Bollnäs och Hälsingland – från gjuten betongplatta till färdig byggnad.</p>
        <p><a href="/offert">Begär kostnadsfri offert på garage</a>.</p>
      </main>
    `,
  },
  {
    route: '/om-oss',
    title: 'Om WSH Bygg | Din lokala byggfirma i Alfta & Hälsingland',
    description:
      'Läs om WSH Bygg. Vi är ditt lokala byggföretag med bas i Alfta som utför grund & gjutning, om- & tillbyggnad, takbyte och renovering i Hälsingland.',
    canonical: 'https://wshbygg.se/om-oss',
    body: `
      <main>
        <h1>Om WSH Bygg</h1>
        <p>WSH Bygg grundades 2018 av snickaren Robin Ehn med bas i Alfta. Vi hjälper villaägare, fastighetsägare och företag i Ovanåkers kommun, Edsbyn, Bollnäs och hela Hälsingland med gediget hantverk från grund till färdigt tak.</p>
        <p><a href="/kontakt">Kontakta oss för rådgivning</a>.</p>
      </main>
    `,
  },
  {
    route: '/kontakt',
    title: 'Kontakta WSH Bygg | Offert och Rådgivning i Alfta & Hälsingland',
    description:
      'Kontakta WSH Bygg i Alfta. Vi utför grund & gjutningar, om- & tillbyggnader, takbyten och renoveringar i Alfta, Edsbyn, Bollnäs och Hälsingland. Ring 070-652 99 36.',
    canonical: 'https://wshbygg.se/kontakt',
    body: `
      <main>
        <h1>Kontakta WSH Bygg</h1>
        <p>Hör av dig till oss för kostnadsfritt platsbesök, rådgivning och offert i Alfta, Edsbyn, Bollnäs och hela Hälsingland.</p>
        <p>Telefon: <a href="tel:0706529936">070-652 99 36</a> | E-post: <a href="mailto:wshbygg@hotmail.com">wshbygg@hotmail.com</a></p>
      </main>
    `,
  },
  {
    route: '/offert',
    title: 'Begär kostnadsfri offert | WSH Bygg Alfta & Hälsingland',
    description:
      'Beskriv ditt projekt och begär en kostnadsfri offert för bygg-, gjutnings- eller renoveringsarbeten med Alfta och Hälsingland som bas.',
    canonical: 'https://wshbygg.se/offert',
    body: `
      <main>
        <h1>Begär kostnadsfri offert</h1>
        <p>Beskriv ditt byggprojekt så återkommer WSH Bygg med en tydlig offert och kalkyl inom 24 timmar. Kostnadsfritt platsbesök i Alfta, Edsbyn, Bollnäs och Hälsingland ingår alltid.</p>
      </main>
    `,
  },
];

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildRouteHtml(entry) {
  const safeTitle = escapeText(entry.title);
  const safeTitleAttr = escapeAttr(entry.title);
  const safeDescAttr = escapeAttr(entry.description);
  const safeCanonical = escapeAttr(entry.canonical);

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  const fallbackHtml = `<div id="root"><div style="min-height:100vh;background:#0f172a;color:#f8fafc;font-family:Outfit,system-ui,sans-serif;padding:40px 24px;max-width:960px;margin:0 auto">${navHtml}${entry.body}${footerHtml}</div></div>`;
  html = html.replace('<div id="root"></div>', fallbackHtml);

  return html;
}

for (const entry of routes) {
  const html = buildRouteHtml(entry);
  if (entry.route === '/') {
    fs.writeFileSync(baseHtmlPath, html, 'utf8');
  } else {
    const outDir = path.join(distDir, entry.route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
}

console.log(`Generated static SEO HTML for ${routes.length} routes.`);
