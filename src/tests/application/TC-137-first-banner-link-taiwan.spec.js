const { test, expect } = require('@playwright/test');
const BannerPage = require('../../pages/banner.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/banner.locators');

test.describe('TC-137: Verify first top banner link redirection for tw-zh locale', () => {
  let bannerPage;

  test.beforeEach(async ({ page }) => {
    bannerPage = new BannerPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.taiwan}`);
  });

  test('should redirect to vision test page', async ({ page }) => {
    await bannerPage.clickFirstBanner();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toBe(TD.urls.visionTest);
  });

  test('should trigger navigation on click', async ({ page }) => {
    await bannerPage.clickFirstBanner();
    await page.waitForURL(TD.urlPatterns.visionTest);
    await expect(page).toHaveURL(TD.urlPatterns.visionTest);
  });

  test('should be accessible via keyboard', async ({ page }) => {
    await loc.topBannerFirst(page).focus();
    await page.keyboard.press('Enter');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(TD.urlPatterns.visionTest);
  });
});