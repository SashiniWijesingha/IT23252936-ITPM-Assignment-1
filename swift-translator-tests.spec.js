const { test, expect } = require('@playwright/test');

// ================= CONFIG =================
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 3000,
    afterClear: 1200,
    translation: 2500,
    betweenTests: 1200
  },
  selectors: {
    input: 'textarea',
    output:
      'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};


// ---------- UI ----------
test(TEST_DATA.ui.id, async () => {
  const input = await translator.inputBox();
  const output = await translator.outputBox();

  await translator.clear();

  await input.type(TEST_DATA.ui.partial, { delay: 120 });
  await test.info().timeout(10000);

  let txt = (await output.textContent()).trim();
  expect(txt.length).toBeGreaterThan(0);

  await input.type(TEST_DATA.ui.full.replace(TEST_DATA.ui.partial, ''), {
    delay: 120
  });

  await test.info().timeout(10000);

  txt = (await output.textContent()).trim();
  expect(txt).toBe(TEST_DATA.ui.expected);
});
