const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    const filePath = `file:///${path.resolve('og-card.html').replace(/\\/g, '/')}`;

    await page.goto(filePath, { waitUntil: 'networkidle2' });
    await page.setViewport({ width: 1200, height: 630 });

    await page.screenshot({
      path: 'images/og-image.jpg',
      type: 'jpeg',
      quality: 90
    });

    console.log('OG image saved as images/og-image.jpg');

    await browser.close();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
