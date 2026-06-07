const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    const filePath = `file:///${path.resolve('index.html').replace(/\\/g, '/')}`;

    await page.goto(filePath, { waitUntil: 'networkidle2' });
    await page.setViewport({ width: 1280, height: 1024 });

    await page.screenshot({
      path: 'screenshot.png',
      fullPage: true,
      type: 'png'
    });

    console.log('Screenshot saved as screenshot.png');

    await browser.close();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();