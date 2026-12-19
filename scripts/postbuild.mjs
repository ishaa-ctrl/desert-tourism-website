import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const distTemplate = path.join(distDir, 'template.html');
const distAssets = path.join(distDir, 'assets');
const rootAssets = path.join(root, 'assets');

if (!fs.existsSync(distTemplate)) {
  throw new Error('dist/template.html not found. Run vite build first.');
}

fs.rmSync(rootAssets, { recursive: true, force: true });
fs.cpSync(distAssets, rootAssets, { recursive: true });

const baseHtml = fs.readFileSync(distTemplate, 'utf8');

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': 'https://desertshj.com/#organization',
  name: 'Desert Tourism LLC',
  url: 'https://desertshj.com/',
  logo: 'https://desertshj.com/static/assets/desert-tourism-logo.png',
  image: 'https://desertshj.com/static/assets/desert-safari.jpeg',
  description:
    'Sharjah-based tourism company offering UAE desert safaris, dune bashing, Dubai & Abu Dhabi city tours, visit visa assistance, flight tickets, hotel bookings, and airport transfers.',
  telephone: ['+971-6-563-6456', '+971-50-266-9717'],
  email: 'info@desertshj.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Shop No. 12, Al Mansoor Building, Behind Al Ansari Exchange, Umm Al Tharafa Street, Rolla',
    addressLocality: 'Sharjah',
    addressCountry: 'AE',
  },
  hasMap:
    'https://www.google.com/maps/search/?api=1&query=Shop%20No%2012%20Al%20Mansoor%20Building%20Behind%20Al%20Ansari%20Exchange%20Umm%20Al%20Tharafa%20Street%20Rolla%20Sharjah%20UAE',
  sameAs: [
    'https://www.facebook.com/share/14kYcKGstUQ/?mibextid=wwXIfr',
    'https://www.instagram.com/desert_tourism_llc?igsi=MTF1emM2cHJuMHJkcA==',
    'https://youtu.be/V197-7VZaoo?si=t8eZ0OlMg3r1NFgA',
  ],
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://desertshj.com/#website',
  url: 'https://desertshj.com/',
  name: 'Desert Tourism LLC',
  publisher: { '@id': 'https://desertshj.com/#organization' },
};

const routes = [
  {
    outFile: 'index.html',
    title: 'Desert Tourism LLC | UAE Adventures & Desert Safaris',
    description:
      'Desert Tourism LLC is a Sharjah-based UAE travel partner offering desert safaris, dune bashing, Dubai & Abu Dhabi city tours, flights, hotels, visas, and transfers.',
    url: 'https://desertshj.com/',
    breadcrumbName: 'Home',
    priority: '1.0',
    includeInSitemap: true,
  },
  {
    outFile: 'about/index.html',
    title: 'About Us | Desert Tourism LLC — 17+ Years in UAE Travel',
    description:
      'Learn about Desert Tourism LLC in Rolla, Sharjah — 17+ years of UAE tourism experience, well-maintained 4x4 vehicles, and dedicated travel support.',
    url: 'https://desertshj.com/about/',
    breadcrumbName: 'About Us',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    outFile: 'experiences/index.html',
    title: 'UAE Experiences | Desert Safari, City Tours & Cruises — Desert Tourism LLC',
    description:
      'Explore Desert Safaris, Dune Bashing, Dubai City Tours, Abu Dhabi Tours, Dhow Cruises, Desert Camps, and Camel Rides across the UAE.',
    url: 'https://desertshj.com/experiences/',
    breadcrumbName: 'Experiences',
    priority: '0.9',
    serviceName: 'UAE Desert Safaris & City Tours',
    includeInSitemap: true,
  },
  {
    outFile: 'services/index.html',
    title: 'Travel Services | Flights, Hotels, Visas & Packages — Desert Tourism LLC',
    description:
      'Complete UAE travel services: flight tickets, hotel bookings, visa services, holiday packages, travel insurance, airport transfers, and private & group tours.',
    url: 'https://desertshj.com/services/',
    breadcrumbName: 'Services',
    priority: '0.9',
    serviceName: 'UAE Travel, Visa & Booking Services',
    includeInSitemap: true,
  },
  {
    outFile: 'contact/index.html',
    title: 'Contact Us | Plan Your UAE Trip — Desert Tourism LLC',
    description:
      'Contact Desert Tourism LLC in Sharjah via WhatsApp (+971 50 266 9717), phone (+971 6 563 6456), or email (info@desertshj.com) to plan your UAE journey.',
    url: 'https://desertshj.com/contact/',
    breadcrumbName: 'Contact Us',
    priority: '0.8',
    includeInSitemap: true,
  },
  {
    outFile: 'desert-safari-dubai/index.html',
    title:
      'Desert Safari Dubai, Sharjah & UAE | 4x4 Dune Bashing & Camp — Desert Tourism LLC',
    description:
      'Book Desert Safari in Dubai, Sharjah, and across the UAE with Desert Tourism LLC. Enjoy 4x4 dune bashing, camel rides, live entertainment, desert camp hospitality, and BBQ dinner.',
    url: 'https://desertshj.com/desert-safari-dubai/',
    breadcrumbName: 'Desert Safari Dubai & Sharjah',
    priority: '0.9',
    serviceName: 'Desert Safari Dubai & Sharjah',
    includeInSitemap: true,
  },
  {
    outFile: 'holiday-tours-uae/index.html',
    title:
      'Holiday Tours & Holiday Packages UAE | Dubai, Abu Dhabi & Sharjah — Desert Tourism LLC',
    description:
      'Plan Holiday Tours and Holiday Packages in the UAE with Desert Tourism LLC. Guided Dubai City Tours, Abu Dhabi Tours, Desert Safaris, hotel bookings, flights, and transfers.',
    url: 'https://desertshj.com/holiday-tours-uae/',
    breadcrumbName: 'Holiday Tours UAE',
    priority: '0.9',
    serviceName: 'Holiday Tours & Packages UAE',
    includeInSitemap: true,
  },
  {
    outFile: 'uae-visit-visa/index.html',
    title: 'UAE Visit Visa Assistance | Travel Agency Sharjah — Desert Tourism LLC',
    description:
      'Looking for Visit Visa UAE support? Desert Tourism LLC in Rolla, Sharjah offers straightforward UAE visit visa assistance for individuals, families, and travellers.',
    url: 'https://desertshj.com/uae-visit-visa/',
    breadcrumbName: 'UAE Visit Visa',
    priority: '0.9',
    serviceName: 'UAE Visit Visa Assistance',
    includeInSitemap: true,
  },
  {
    outFile: 'uae-tour-packages/index.html',
    title:
      'UAE Tour Packages & Dubai Tour Packages | Travel Agency Sharjah — Desert Tourism LLC',
    description:
      'Discover customizable UAE Tour Packages and Dubai Tour Packages from Desert Tourism LLC, a trusted travel agency in Rolla, Sharjah with 17+ years of experience.',
    url: 'https://desertshj.com/uae-tour-packages/',
    breadcrumbName: 'UAE & Dubai Tour Packages',
    priority: '0.9',
    serviceName: 'UAE & Dubai Tour Packages',
    includeInSitemap: true,
  },
  {
    outFile: '404.html',
    title: 'Page Not Found | Desert Tourism LLC',
    description: 'The page you are looking for could not be found on Desert Tourism LLC.',
    url: 'https://desertshj.com/404.html',
    breadcrumbName: '404',
    priority: '0.1',
    includeInSitemap: false,
    noindex: true,
  },
];

for (const route of routes) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement:
      route.url === 'https://desertshj.com/'
        ? [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://desertshj.com/',
            },
          ]
        : [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://desertshj.com/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: route.breadcrumbName,
              item: route.url,
            },
          ],
  };

  const schemas = [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, breadcrumbSchema];
  if (route.serviceName) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: route.serviceName,
      provider: { '@id': 'https://desertshj.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
      url: route.url,
    });
  }

  const schemaTags = schemas
    .map(
      (s) =>
        `  <script type="application/ld+json">${JSON.stringify(s)}</script>`
    )
    .join('\n');

  const robotsMeta = route.noindex
    ? '  <meta name="robots" content="noindex, nofollow" />\n'
    : '';

  let html = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${route.url}" />`
    )
    .replace(
      /<meta property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      '</head>',
      `${robotsMeta}  <meta property="og:url" content="${route.url}" />\n${schemaTags}\n</head>`
    );

  const outPath = path.join(root, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

// Generate sitemap.xml
const today = new Date().toISOString().split('T')[0];
const sitemapEntries = routes
  .filter((r) => r.includeInSitemap)
  .map(
    (r) => `  <url>
    <loc>${r.url}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;

fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemapXml, 'utf8');
console.log('Generated all route HTML files, structured data, and sitemap.xml.');
