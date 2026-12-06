const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    console.log('Opening website...');
    await page.goto('https://quran-recitation-sooty.vercel.app/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Asim എന്ന പേര് സ്ക്രീനിൽ വരുന്നതുവരെ കാത്തിരിക്കുന്നു
    const asimText = page.getByText('Asim', { exact: true });
    await asimText.waitFor({ state: 'visible', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Asim-ന്റെ തൊട്ടടുത്തുള്ള Mark as Read ബട്ടൺ XPath വഴി കൃത്യമായി കണ്ടെത്തുന്നു
    const markButton = page.locator('xpath=//*[normalize-space(text())="Asim"]/ancestor::*[.//button][1]//button[contains(., "Mark as Read")]').first();

    if (await markButton.isVisible()) {
      await markButton.click();
      console.log('Successfully clicked Mark as Read for Asim!');
      await page.waitForTimeout(5000);
    } else {
      // ബാക്കപ്പ് രീതി: Asim-ന് നേരെയുള്ള ബട്ടൺ കണ്ടെത്താനുള്ള മറ്റൊരു വഴി
      const rowButton = page.locator('div', { hasText: 'Asim' }).filter({ hasText: 'Mark as Read' }).last().locator('button');
      if (await rowButton.isVisible()) {
        await rowButton.click();
        console.log('Successfully clicked via backup locator!');
        await page.waitForTimeout(5000);
      } else {
        console.log('Button still not found or already completed.');
      }
    }
  } catch (error) {
    console.error('Error occurred:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
