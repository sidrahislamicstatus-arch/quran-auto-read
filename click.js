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

    // Asim-ന്റെ കാർഡിലുള്ള Mark as Read ബട്ടൺ കണ്ടെത്തുന്നു
    const markButton = page.locator(
      'xpath=//*[normalize-space(text())="Asim"]/ancestor::*[.//button][1]//button[@data-action="mark"]'
    ).first();

    // Asim-ന്റെ കാർഡിൽ Undo ബട്ടൺ ഉണ്ടോ (ഇതിനകം Read ആണോ) എന്ന് പരിശോധിക്കുന്നു
    const undoButton = page.locator(
      'xpath=//*[normalize-space(text())="Asim"]/ancestor::*[.//button][1]//button[@data-action="undo"]'
    ).first();

    if (await markButton.isVisible()) {
      await markButton.click();
      console.log('Successfully clicked Mark as Read for Asim!');
      await page.waitForTimeout(5000);
    } else if (await undoButton.isVisible()) {
      console.log('Asim is already marked as read today.');
    } else {
      console.log('Neither Mark as Read nor Undo button found for Asim.');
    }
  } catch (error) {
    console.error('Error occurred:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
