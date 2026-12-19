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

// Clean old root /assets and copy fresh build assets
fs.rmSync(rootAssets, { recursive: true, force: true });
fs.cpSync(distAssets, rootAssets, { recursive: true });

const baseHtml = fs.readFileSync(distTemplate, 'utf8');

const routes = [
  {
    outFile: 'index.html',
    title: 'Desert Tourism LLC | UAE Adventures & Desert Safaris',
    description:
      'Desert Tourism LLC is a Sharjah-based UAE travel partner offering desert safaris, dune bashing, Dubai & Abu Dhabi city tours, flights, hotels, visas, and transfers.',
    url: 'https://desertshj.com/',
  },
  {
    outFile: 'about/index.html',
    title: 'About Us | Desert Tourism LLC — 17+ Years in UAE Travel',
    description:
      'Learn about Desert Tourism LLC in Rolla, Sharjah — 17+ years of UAE tourism experience, well-maintained 4x4 vehicles, and dedicated travel support.',
    url: 'https://desertshj.com/about/',
  },
  {
    outFile: 'experiences/index.html',
    title: 'UAE Experiences | Desert Safari, City Tours & Cruises — Desert Tourism LLC',
    description:
      'Explore Desert Safaris, Dune Bashing, Dubai City Tours, Abu Dhabi Tours, Dhow Cruises, Desert Camps, and Camel Rides across the UAE.',
    url: 'https://desertshj.com/experiences/',
  },
  {
    outFile: 'services/index.html',
    title: 'Travel Services | Flights, Hotels, Visas & Packages — Desert Tourism LLC',
    description:
      'Complete UAE travel services: flight tickets, hotel bookings, visa services, holiday packages, travel insurance, airport transfers, and private & group tours.',
    url: 'https://desertshj.com/services/',
  },
  {
    outFile: 'contact/index.html',
    title: 'Contact Us | Plan Your UAE Trip — Desert Tourism LLC',
    description:
      'Contact Desert Tourism LLC in Sharjah via WhatsApp (+971 50 266 9717), phone (+971 6 563 6456), or email (info@desertshj.com) to plan your UAE journey.',
    url: 'https://desertshj.com/contact/',
  },
  {
    outFile: '404.html',
    title: 'Page Not Found | Desert Tourism LLC',
    description: 'The page you are looking for could not be found on Desert Tourism LLC.',
    url: 'https://desertshj.com/404.html',
  },
];

for (const route of routes) {
  let html = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${route.description}" />`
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
      `  <meta property="og:url" content="${route.url}" />\n</head>`
    );

  const outPath = path.join(root, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

console.log('Generated root route HTML files and synced /assets successfully.');
