const { test, expect } = require('@playwright/test');
const BannerPage = require('../../pages/banner.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/banner.locators');

test.describe('TC-140: Verify second top banner link redirection for tw-zh locale', () => {
  let bannerPage;

  test.beforeEach(async ({ page }) => {
    bannerPage = new BannerPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.taiwan}`);
  });

  test('should redirect to lens personalizer page', async ({ page }) => {
    await bannerPage.clickSecondBanner();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toBe(TD.urls.lensPersonalizer);
  });

  test('should trigger navigation on click', async ({ page }) => {
    await bannerPage.clickSecondBanner();
    await page.waitForURL(TD.urlPatterns.lensPersonalizer);
    await expect(page).toHaveURL(TD.urlPatterns.lensPersonalizer);
  });

  test('should show hover behavior', async ({ page }) => {
    await loc.topBannerSecond(page).hover();
    const cursor = await loc.topBannerSecond(page).evaluate(el => window.getComputedStyle(el).cursor);
    expect(cursor).toBe('pointer');
  });
});