const testData = {
  urls: {
    home: 'https://www.essilor.com',
    visionTest: 'https://www.essilor.com/tw-zh/vision-test/',
    lensPersonalizer: 'https://www.essilor.com/tw-zh/personalize-your-essilor-lens/'
  },
  urlPatterns: {
    home: /essilor\.com/,
    visionTest: /vision-test/,
    lensPersonalizer: /personalize-your-essilor-lens/
  },
  locales: {
    taiwan: 'tw-zh',
    philippines: 'ph-en',
    usa: 'us-en',
    france: 'fr-fr',
    germany: 'de-de',
    india: 'in-en',
    china: 'cn-zh',
    hongKong: 'hk-zh',
    spain: 'es-es',
    portugal: 'pt-pt',
    italy: 'it-it',
    japan: 'ja-jp'
  },
  characterLimits: {
    title: 75,
    description: 190
  },
  testText: {
    char50: 'A'.repeat(50),
    char75: 'B'.repeat(75),
    char76: 'C'.repeat(76),
    char100: 'D'.repeat(100),
    char189: 'E'.repeat(189),
    char190: 'F'.repeat(190),
    char191: 'G'.repeat(191),
    char250: 'H'.repeat(250),
    specialChars: '!@#$%^&*()_+-=[]{}|;:,.<>?',
    frenchText: 'Café résumé naïve château',
    spanishText: 'Español ñoño',
    japaneseHiragana: 'ひらがな',
    japaneseKatakana: 'カタカナ',
    japaneseKanji: '漢字',
    portugueseText: 'Português ção'
  },
  bannerText: {
    visionTest: '幾分鐘完成視力檢測－立即開始',
    lensDesigner: '打造您的下一副依視路鏡片－立即開始'
  },
  socialMedia: {
    tiktokUrl: 'https://www.tiktok.com/@essilor'
  },
  errors: {
    titleRequired: 'Title is required',
    descriptionRequired: 'Description is required',
    titleTooLong: 'Title must not exceed 75 characters',
    descriptionTooLong: 'Description must not exceed 190 characters'
  }
};

module.exports = testData;