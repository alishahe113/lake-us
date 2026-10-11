import fs from 'fs';

function updateFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1507525428034-b723cf961d3e[^\s"']*/g, '/images/lakes/lake-shore-800w.webp');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1544644181-1484b3fdfc62[^\s"']*/g, '/images/lakes/lake-superior-800w.webp');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1506744038136-46273834b3fb[^\s"']*/g, '/images/lakes/lake-alpine-800w.webp');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1476514525535-07fb3b4ae5f1[^\s"']*/g, '/images/lakes/lake-mead-800w.webp');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1469854523086-cc02fe5d8800[^\s"']*/g, '/images/lakes/lake-mountain-800w.webp');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1501785888041-af3ef285b470[^\s"']*/g, '/images/lakes/lake-sunset-800w.webp');
  content = content.replace(/https:\/\/images\.unsplash\.com\/photo-1494526585095-c41746248156[^\s"']*/g, '/images/lakes/lake-forest-800w.webp');
  fs.writeFileSync(file, content, 'utf8');
  console.log('Successfully updated', file);
}

updateFile('src/data/lakes.ts');
updateFile('src/data/additionalLakes.ts');
