const { test, expect } = require('@playwright/test');
const BannerPage = require('../../pages/banner.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/banner.locators');

test.describe('TC-131: Verify second top banner visibility for tw-zh locale', () => {
  let bannerPage;

  test.beforeEach(async ({ page }) => {
    bannerPage = new BannerPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.taiwan}`);
  });

  test('should display second banner above navigation', async ({ page }) => {
    const isVisible = await bannerPage.isSecondBannerVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should show Chinese text for lens designer', async ({ page }) => {
    const bannerText = await bannerPage.getSecondBannerText();
    expect(bannerText).toContain(TD.bannerText.lensDesigner);
  });

  test('should appear above main navigation', async ({ page }) => {
    const isAbove = await bannerPage.isBannerAboveNavigation(loc.topBannerSecond(page));
    expect(isAbove).toBeTruthy();
  });
});