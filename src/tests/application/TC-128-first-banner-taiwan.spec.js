const { test, expect } = require('@playwright/test');
const BannerPage = require('../../pages/banner.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/banner.locators');

test.describe('TC-128: Verify first top banner display for tw-zh locale', () => {
  let bannerPage;

  test.beforeEach(async ({ page }) => {
    bannerPage = new BannerPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.taiwan}`);
  });

  test('should display first banner above navigation', async ({ page }) => {
    const isVisible = await bannerPage.isFirstBannerVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should show Chinese text for vision test', async ({ page }) => {
    const bannerText = await bannerPage.getFirstBannerText();
    expect(bannerText).toContain(TD.bannerText.visionTest);
  });

  test('should appear above main navigation', async ({ page }) => {
    const isAbove = await bannerPage.isBannerAboveNavigation(loc.topBannerFirst(page));
    expect(isAbove).toBeTruthy();
  });
});