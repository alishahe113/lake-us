import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../public/images/lakes');

fs.mkdirSync(outDir, { recursive: true });

const IMAGES = [
  { id: 'photo-1507525428034-b723cf961d3e', slug: 'lake-shore' },
  { id: 'photo-1544644181-1484b3fdfc62', slug: 'lake-superior' },
  { id: 'photo-1506744038136-46273834b3fb', slug: 'lake-alpine' },
  { id: 'photo-1476514525535-07fb3b4ae5f1', slug: 'lake-mead' },
  { id: 'photo-1469854523086-cc02fe5d8800', slug: 'lake-mountain' },
  { id: 'photo-1501785888041-af3ef285b470', slug: 'lake-sunset' },
  { id: 'photo-1494526585095-c41746248156', slug: 'lake-forest' }
];

const SIZES = [
  { suffix: '400w', width: 400 },
  { suffix: '800w', width: 800 },
  { suffix: '1200w', width: 1200 }
];

async function run() {
  for (const img of IMAGES) {
    for (const size of SIZES) {
      const fileName = `${img.slug}-${size.suffix}.webp`;
      const filePath = path.join(outDir, fileName);
      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
        console.log(`Skipping existing: ${fileName}`);
        continue;
      }
      const url = `https://images.unsplash.com/${img.id}?auto=format&fit=crop&w=${size.width}&q=80&fm=webp`;
      try {
        console.log(`Fetching ${url} -> ${fileName}...`);
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buffer = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(filePath, buffer);
        console.log(`Saved ${fileName} (${buffer.length} bytes)`);
      } catch (e) {
        console.error(`Failed ${fileName}:`, e.message);
      }
    }
  }
  console.log('Finished downloading all WebP lake images.');
}

run();
