const { test, expect } = require('@playwright/test');
const BannerPage = require('../../pages/banner.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/banner.locators');

test.describe('TC-129: Verify first top banner click functionality for tw-zh locale', () => {
  let bannerPage;

  test.beforeEach(async ({ page }) => {
    bannerPage = new BannerPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.taiwan}`);
  });

  test('should be clickable', async ({ page }) => {
    await expect(loc.topBannerFirst(page)).toBeVisible();
    const isClickable = await loc.topBannerFirst(page).isEnabled();
    expect(isClickable).toBeTruthy();
  });

  test('should navigate to vision test page', async ({ page }) => {
    await bannerPage.clickFirstBanner();
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(TD.urlPatterns.visionTest);
  });

  test('should change cursor on hover', async ({ page }) => {
    await loc.topBannerFirst(page).hover();
    const cursor = await loc.topBannerFirst(page).evaluate(el => window.getComputedStyle(el).cursor);
    expect(cursor).toBe('pointer');
  });
});