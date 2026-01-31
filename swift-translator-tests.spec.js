const { test, expect } = require('@playwright/test');

// ================= CONFIG =================
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 3000,
    afterClear: 1200,
    translation: 5000,
    betweenTests: 1200
  },
  selectors: {
    input: 'textarea',
    output:
      'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// ================= TEST DATA =================
// ================= TEST DATA =================
const TEST_DATA = {
  positive: [
    {
      id: 'Pos_Fun_001',
      input: 'mama bath kanavaa',
      expected: 'මම බත් කනවා'
    },
    {
      id: 'Pos_Fun_002',
      input: 'api heta yamu',
      expected: 'අපි හෙට යමු'
    },
    {
      id: 'Pos_Fun_003',
      input: 'oyaata haridha',
      expected: 'ඔයාට හරිද'
    },
    {
      id: 'Pos_Fun_004',
      input: 'mata salli naehae',
      expected: 'මට සල්ලි නැහැ'
    },
    {
      id: 'Pos_Fun_005',
      input: 'loku salli dhenna',
      expected: 'ලොකු සල්ලි දෙන්න'
    },
    {
      id: 'Pos_Fun_006',
      input: 'karuNaakara mata podi udhavvak dhenna',
      expected: 'කරුණාකර මට පොඩි උදව්වක් දෙන්න'
    },
    {
      id: 'Pos_Fun_007',
      input: 'api iiyee gaha LaGAta  giyaa saha gedhara aavaa',
      expected: 'අපි ඊයේ ගහ ළඟට  ගියා සහ ගෙදර ආවා'
    },
    {
      id: 'Pos_Fun_008',
      input: 'mama ofis giyaa namuth traffic ',
      expected: 'මම ඔෆිස් ගියා නමුත් traffic'
    },
    {
      id: 'Pos_Fun_009',
      input: 'mama laeptop eka Repair karanna shop eka giyaa',
      expected: 'මම ලැප්ටොප් එක Repair කරන්න shop එක ගියා'
    },
    {
      id: 'Pos_Fun_010',
      input: 'mama Colombo bus stand LaGA innavaa',
      expected: 'මම Colombo bus stand ළඟ ඉන්නවා'
    },
    {
      id: 'Pos_Fun_011',
      input: 'api next week project eka submit karamu',
      expected: 'අපි next week project එක submit කරමු'
    },
    {
      id: 'Pos_Fun_012',
      input: 'hari hari lassana vidhihak thiyenavaa',
      expected: 'හරි හරි ලස්සන විදිහක් තියෙනවා'
    },
    {
      id: 'Pos_Fun_013',
      input: 'mama rupiyal 2500 pay kaLaa',
      expected: 'මම රුපියල් 2500 pay කළා'
    },
    {
      id: 'Pos_Fun_014',
      input: 'api 2026-02-10 dhavasa 9.30ta hamuvemu',
      expected: 'අපි 2026-02-10 දවස 9.30ට හමුවෙමු'
    },
    {
      id: 'Pos_Fun_015',
      input: 'api okkoma Lamayi eka gedhara innee',
      expected: 'අපි ඔක්කොම ළමයි එක ගෙදර ඉන්නේ'
    },
    {
      id: 'Pos_Fun_016',
      input: 'mama adha udhen nagitalaa office yanakota loku vaessa',
      expected: 'මම අද උදෙන් නගිටලා office යනකොට ලොකු වැස්ස'
    },
    {
      id: 'Pos_Fun_017',
      input: `mama gedhara aava

amma bath hadhalaa thibba

api passe tea bomu`,
      expected: `මම ගෙදර ආව

අම්ම බත් හදලා තිබ්බ

අපි පස්සෙ tea බොමු`
    },
    {
      id: 'Pos_Fun_018',
      input: 'mama database  server  eka restart kaLaa',
      expected: 'මම database  server  එක restart කළා'
    },
    {
      id: 'Pos_Fun_019',
      input: 'karunakara oyata puluvannam document eka email karanna...',
      expected: 'කරුනකර ඔයට පුලුවන්නම් document එක email කරන්න...'
    },
    {
      id: 'Pos_Fun_020',
      input: 'mama gedhara yanavaa, ayeth enne heta',
      expected: 'මම ගෙදර යනවා, අයෙත් එන්නෙ හෙට'
    },
    {
      id: 'Pos_Fun_021',
      input: 'adha weather eka supiri nisa api beach yamu',
      expected: 'අද weather එක සුපිරි නිස අපි beach යමු'
    },
    {
      id: 'Pos_Fun_022',
      input: 'oyata adha office yanavadha, naethnam campus dha',
      expected: 'ඔයට අද office යනවද, නැත්නම් campus ද'
    },
    {
      id: 'Pos_Fun_023',
      input: 'mama heta class yanna naee, namuth online lecture yanava',
      expected: 'මම හෙට class යන්න නෑ, නමුත් online lecture යනව'
    },
    {
      id: 'Pos_Fun_024',
      input: 'api meeting eka hari lassanata kalaa',
      expected: 'අපි meeting එක හරි ලස්සනට කලා'
    }
  ],

  negative: [
    {
      id: 'Neg_Fun_025',
      input: 'mama baTh kanna',
      expected: 'මම බත් කන්න'
    },
    {
      id: 'Neg_Fun_026',
      input: 'mama hari sathuta 😊 inne',
      expected: 'මම හරි සතුට 😊 ඉන්නෙ'
    },
    {
      id: 'Neg_Fun_027',
      input: 'mama $$$ salli denna',
      expected: 'මම $$$ සල්ලි දෙන්න'
    },
    {
      id: 'Neg_Fun_028',
      input: 'MaMa GeDhArA YaNaWa',
      expected: 'මම ගෙදර යනව'
    },
    {
      id: 'Neg_Fun_029',
      input: 'mama asap enna oni',
      expected: 'මම ASAP එන්න ඔනි'
    },
    {
      id: 'Neg_Fun_030',
      input: 'mamagedharayanawaheta',
      expected: 'mamagedharayanawaheta'
    },
    {
      id: 'Neg_Fun_031',
      input: 'mama gedara yanawa',
      expected: 'මම ගෙඩර යනwඅ'
    },
    {
      id: 'Neg_Fun_032',
      input: 'mama gaharata jiyanawa',
      expected: 'මම ගහරට ජියනwඅ'
    },
    {
      id: 'Neg_Fun_033',
      input: 'mama???? gedhara!!! yanna',
      expected: 'මම???? ගෙදර!!! යන්න'
    },
    {
      id: 'Neg_Fun_034',
      input: 'mama YOLO widihakta inne',
      expected: 'මම YOLO wඉඩිහක්ට ඉන්නේ'
    }
  ],

  ui: {
    id: 'TC-UI01',
    partial: 'dhaen bath kamu ethakota hari',
    full: 'dhaen bath kamu ethakota hari',
    expected: 'දැන් බත් කමු එතකොට හරි'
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
        expect(result).toBe(tc.expected);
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
