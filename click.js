const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    console.log('Opening website...');
    // networkidle-ന് പകരം domcontentloaded ഉപയോഗിക്കുന്നു
    await page.goto('https://quran-recitation-sooty.vercel.app/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    console.log('Waiting for Asim to appear on screen...');
    // "Asim" എന്ന പേര് സ്ക്രീനിൽ ലോഡ് ആകുന്നതുവരെ പരമാവധി 30 സെക്കൻഡ് കാത്തിരിക്കുന്നു
    const asimText = page.getByText('Asim', { exact: true });
    await asimText.waitFor({ state: 'visible', timeout: 30000 });

    // ബട്ടണുകൾ പൂർണ്ണമായി സജ്ജമാകാൻ 2 സെക്കൻഡ് കൂടി കാത്തിരിക്കുന്നു
    await page.waitForTimeout(2000);

    // Asim എന്ന പേര് അടങ്ങുന്ന ബോക്സിലെ "Mark as Read" ബട്ടൺ കണ്ടെത്തുന്നു
    const asimCard = page.locator('div').filter({ has: asimText }).last();
    const markButton = asimCard.locator('button', { hasText: 'Mark as Read' });

    if (await markButton.isVisible()) {
      await markButton.click();
      console.log('Successfully clicked Mark as Read for Asim!');
      // ഡാറ്റാബേസിൽ സേവ് ആകാൻ 5 സെക്കൻഡ് കാത്തിരിക്കുന്നു
      await page.waitForTimeout(5000);
    } else {
      console.log('Mark as Read button not found or Asim is already marked as read.');
    }
  } catch (error) {
    console.error('Error occurred:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
