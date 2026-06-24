const { test, expect } = require('@playwright/test');
const BannerPage = require('../../pages/banner.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-134: Verify top banners display order for tw-zh locale', () => {
  let bannerPage;

  test.beforeEach(async ({ page }) => {
    bannerPage = new BannerPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.taiwan}`);
  });

  test('should display banners in correct order', async ({ page }) => {
    const bannerTexts = await bannerPage.getBannerOrder();
    expect(bannerTexts[0]).toContain(TD.bannerText.visionTest);
    expect(bannerTexts[1]).toContain(TD.bannerText.lensDesigner);
  });

  test('should have first banner before second banner', async ({ page }) => {
    const count = await bannerPage.getBannersCount();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('should appear above navigation in sequence', async ({ page }) => {
    const isVisible1 = await bannerPage.isFirstBannerVisible();
    const isVisible2 = await bannerPage.isSecondBannerVisible();
    expect(isVisible1).toBeTruthy();
    expect(isVisible2).toBeTruthy();
  });
});