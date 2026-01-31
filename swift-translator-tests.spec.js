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

// ================= TEST DATA =================
const TEST_DATA = {
  positive: [
    {
      id: 'TC-P01',
      input: 'mama bath kanna',
      expected: 'මම බත් කන්න'
    },
    {
      id: 'TC-P02',
      input: 'api heta yamu',
      expected: 'අපි හෙට යමු'
    },
    {
      id: 'TC-P03',
      input: 'oyata hari da',
      expected: 'ඔයාට හරිද'
    },
    {
      id: 'TC-P04',
      input: 'mata salli nae',
      expected: 'මට සල්ලි නැහැ'
    },
    {
      id: 'TC-P05',
      input: 'loku salli denna',
      expected: 'ලොකු සල්ලි දෙන්න'
    },
    {
      id: 'TC-P06',
      input: 'karunakara mama podi udawwak denna',
      expected: 'කරුණාකර මම පොඩි උදව්වක් දෙන්න'
    },
    {
      id: 'TC-P07',
      input: 'api eeyaa gaha langa giyaa saha gedhara awa',
      expected: 'අපි ඊයේ ගහ ළඟ ගියා සහ ගෙදර ආවා'
    },
    {
      id: 'TC-P08',
      input: 'mama office giyaa namuth traffic hari loku',
      expected: 'මම ඔෆිස් ගියා නමුත් ට්‍රැෆික් හරි ලොකු'
    },
    {
      id: 'TC-P09',
      input: 'mama laptop eka repair karanna shop eka giyaa',
      expected: 'මම ලැප්ටොප් එක රිපෙයාර් කරන්න ශොප් එක ගියා'
    },
    {
      id: 'TC-P10',
      input: 'mama Colombo bus stand langa innawa',
      expected: 'මම Colombo bus stand ළඟ ඉන්නවා'
    },
    {
      id: 'TC-P11',
      input: 'api next week project eka submit karamu',
      expected: 'අපි next week project එක submit කරමු'
    },
    {
      id: 'TC-P12',
      input: 'hari hari lassan widihak thiyenawa',
      expected: 'හරි හරි ලස්සන විදිහක් තියෙනවා'
    },
    {
      id: 'TC-P13',
      input: 'mama rupees 2500 pay kala',
      expected: 'මම රුපියල් 2500 pay කළා'
    },
    {
      id: 'TC-P14',
      input: 'api 2026-02-10 dawas 9.30 ta hamuwemu',
      expected: 'අපි 2026-02-10 දවස 9.30ට හමුවෙමු'
    },
    {
      id: 'TC-P15',
      input: 'api okkoma lamayi eka gedhara inne',
      expected: 'අපි ඔක්කොම ළමයි එක ගෙදර ඉන්නේ'
    },
    {
      id: 'TC-P16',
      input:
        'mama adha udhaen nagitalaa office yanakota loku wessa wechcha nisa bus eka hari kalin ennae nae saha mata project eka submit karanna podi prashnayak athiwuna namuth manager mata karunakara wait karanna kiyalaa kiwwa saha passe api meeting eka haduwa',
      expected:
        'මම අද උදෑන නැගිටලා ඔෆිස් යනකොට ලොකු වැස්ස වැටුණු නිසා බස් එක හරි කලින් එන්නේ නැහැ සහ මට project එක submit කරන්න පොඩි ප්‍රශ්නයක් ඇතිවුණා නමුත් manager මට කරුණාකර wait කරන්න කියලා කිව්වා සහ පස්සේ අපි meeting එක හැදුවා'
    },
    {
      id: 'TC-P17',
      input:
        'mama gedhara awa\n\namma bath hadalaa tibba\n\napi passe tea bonna',
      expected:
        'මම ගෙදර ආවා\n\nඅම්මා බත් හදලා තිබ්බා\n\nඅපි පස්සේ තේ බොන්න'
    },
    {
      id: 'TC-P18',
      input:
        'mama database server eka restart karalaa network connection test kala saha application eka hari widihakta wada karanawada kiyalaa baluwa',
      expected:
        'මම database server එක restart කරලා network connection test කළා සහ application එක හරි විදිහකට වැඩ කරනවද කියලා බැලුවා'
    },
    {
      id: 'TC-P19',
      input:
        'karunakara oyata puluwannam document eka email karanna saha adha hawas wenakota mata inform karanna',
      expected:
        'කරුණාකර ඔයාට පුළුවන්නම් document එක email කරන්න සහ අද හවස වෙනකොට මට inform කරන්න'
    },
    {
      id: 'TC-P20',
      input: 'mama gedharayannawa namuth ayeth enne heta',
      expected: 'මම ගෙදර යන්නවා නමුත් ආයෙත් එන්නේ හෙට'
    },
    {
      id: 'TC-P21',
      input: 'adha weather eka supiri nisa api beach yamu',
      expected: 'අද weather එක සුපිරි නිසා අපි beach යමු'
    },
    {
      id: 'TC-P22',
      input:
        'oyata adha office yanawada nathnam work from home karanawada kiyalaa kiyanna',
      expected:
        'ඔයාට අද ඔෆිස් යනවද නැත්නම් work from home කරනවද කියලා කියන්න'
    },
    {
      id: 'TC-P23',
      input:
        'mama heta class yanna nae namuth online lecture ahanawa',
      expected:
        'මම හෙට class යන්න නැහැ නමුත් online lecture අහනවා'
    },
    {
      id: 'TC-P24',
      input:
        'api meeting eka hari lassan widihakta kala saha client samaga kathaa karalaa passe agreement eka sign karamu kiyalaa thiranaya kala',
      expected:
        'අපි meeting එක හරි ලස්සන විදිහකට කළා සහ client සමග කතා කරලා පස්සේ agreement එක sign කරමු කියලා තීරණය කළා'
    }
  ],

  negative: [
    { id: 'TC-N01', input: 'mama baTh kanna' },
    { id: 'TC-N02', input: 'mama hari sathuta 😊 inne' },
    { id: 'TC-N03', input: 'mama $$$ salli denna' },
    { id: 'TC-N04', input: 'MaMa GeDhArA YaNaWa' },
    { id: 'TC-N05', input: 'mama asap enna oni' },
    { id: 'TC-N06', input: 'mamagedharayanawaheta' },
    { id: 'TC-N07', input: 'mama கෙදර yanna' },
    { id: 'TC-N08', input: 'mama gaharata jiyanawa' },
    { id: 'TC-N09', input: 'mama???? gedhara!!! yanna' },
    { id: 'TC-N10', input: 'mama YOLO widihakta inne' }
  ],

  ui: {
    id: 'TC-UI01',
    partial: 'mama bath',
    full: 'mama bath kanna',
    expected: 'මම බත් කන්න'
  }
};



// ================= PAGE OBJECT =================
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
  }

  async inputBox() {
    return this.page.locator(CONFIG.selectors.input).first();
  }

  async outputBox() {
    return this.page.locator(CONFIG.selectors.output).last();
  }

  async clear() {
    const input = await this.inputBox();
    await input.fill('');
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async translate(text) {
    const input = await this.inputBox();
    await input.fill(text);
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
    return (await (await this.outputBox()).textContent()).trim();
  }
}

// ================= TEST SUITE =================
test.describe('SwiftTranslator Automated Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.open();
  });

  // ---------- POSITIVE ----------
  test.describe('Positive Functional Tests', () => {
    for (const tc of TEST_DATA.positive) {
      test(tc.id, async () => {
        await translator.clear();
        const result = await translator.translate(tc.input);
        expect(result).toBe(tc.expected);
      });
    }
  });

  // ---------- NEGATIVE ----------
  test.describe('Negative Functional Tests', () => {
    for (const tc of TEST_DATA.negative) {
      test(tc.id, async () => {
        await translator.clear();
        const result = await translator.translate(tc.input);
        expect(result.length).toBeGreaterThan(0);
      });
    }
  });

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
});
