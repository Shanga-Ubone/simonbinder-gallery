const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const THUMB_WIDTH = 800;
const FOLDERS = ['portfolio', 'commercial', 'trotover', 'westernprovince'];

async function generateThumbnails() {
  for (const folder of FOLDERS) {
    const srcDir = path.join(__dirname, '..', 'public', 'images', folder);
    const destDir = path.join(__dirname, '..', 'public', 'images', 'thumbs', folder);

    fs.mkdirSync(destDir, { recursive: true });

    const files = fs.readdirSync(srcDir).filter(f => /\.(jpg|jpeg)$/i.test(f));
    console.log(`Processing ${files.length} files in ${folder}...`);

    for (const file of files) {
      const src = path.join(srcDir, file);
      const dest = path.join(destDir, file);
      if (fs.existsSync(dest)) continue; // skip if already generated
      await sharp(src)
        .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: 75, progressive: true })
        .toFile(dest);
      process.stdout.write('.');
    }
    console.log(`\nDone: ${folder}`);
  }
}

generateThumbnails().catch(console.error);
