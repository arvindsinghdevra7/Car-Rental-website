const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/City_Palace%2C_Udaipur.jpg/800px-City_Palace%2C_Udaipur.jpg', name: 'udaipur-tour.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Kumbhalgarh_Fort.jpg/800px-Kumbhalgarh_Fort.jpg', name: 'kumbhalgarh-tour.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Vijay_Stambha_Chittorgarh_Fort.jpg/800px-Vijay_Stambha_Chittorgarh_Fort.jpg', name: 'chittorgarh-tour.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nakki_Lake%2C_Mount_Abu.jpg/800px-Nakki_Lake%2C_Mount_Abu.jpg', name: 'mount-abu-tour.jpg' }
];

const targetDir = path.join(__dirname, '../public/tours');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

images.forEach(img => {
  const options = {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  };
  https.get(img.url, options, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(path.join(targetDir, img.name));
      res.pipe(file);
      file.on('finish', () => console.log(`Downloaded ${img.name}`));
    } else {
      console.error(`Failed to download ${img.name}: ${res.statusCode}`);
    }
  }).on('error', err => console.error(err));
});
