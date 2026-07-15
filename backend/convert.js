const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../website/public');

fs.readdir(publicDir, (err, files) => {
  if (err) {
    console.error('Could not list the directory.', err);
    process.exit(1);
  }

  console.log('Starting image conversion to WebP...');
  files.forEach((file) => {
    if (path.extname(file).toLowerCase() === '.png') {
      // Logos ko check karke skip karo
      if (file.toLowerCase().includes('logo')) {
        console.log(`Skipping logo image: ${file}`);
        return;
      }

      const filePath = path.join(publicDir, file);
      const webpPath = path.join(publicDir, file.replace(/\.png$/i, '.webp'));

      sharp(filePath)
        .webp({ quality: 80 }) // Visually lossless quality of 80%
        .toFile(webpPath)
        .then(() => {
          console.log(`✅ Converted: ${file} -> ${path.basename(webpPath)}`);
          // Delete original PNG file
          fs.unlinkSync(filePath);
          console.log(`🗑️ Deleted original: ${file}`);
        })
        .catch((err) => {
          console.error(`❌ Error converting ${file}:`, err);
        });
    }
  });
});
