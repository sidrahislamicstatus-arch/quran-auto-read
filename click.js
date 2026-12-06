const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    console.log('Opening website...');
    await page.goto('https://quran-recitation-sooty.vercel.app/', {
      waitUntil: 'networkidle',
      timeout: 60000
    });

    // ഡാറ്റ ലോഡ് ആകാൻ 5 സെക്കൻഡ് കാത്തിരിക്കുന്നു
    await page.waitForTimeout(5000);

    // "Asim" എന്ന പേരുള്ള കാർഡ്/വരി കണ്ടെത്തി അതിനുള്ളിലെ "Mark as Read" ബട്ടൺ തിരഞ്ഞെടുക്കുന്നു
    const asimCard = page.locator('div', { hasText: /^Asim$/ }).locator('..').locator('..');
    const markButton = asimCard.locator('button', { hasText: 'Mark as Read' });

    if (await markButton.isVisible()) {
      await markButton.click();
      console.log('Successfully clicked Mark as Read for Asim!');
      // ക്ലിക്ക് ചെയ്ത ശേഷം ഡാറ്റാബേസിൽ അപ്‌ഡേറ്റ് ആകാൻ 5 സെക്കൻഡ് കാത്തിരിക്കുന്നു
      await page.waitForTimeout(5000);
    } else {
      console.log('Mark as Read button not found or already marked as read.');
    }
  } catch (error) {
    console.error('Error occurred:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
