const { test, expect } = require('@playwright/test');
const FooterPage = require('../../pages/footer.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/footer.locators');

test.describe('TC-106: Verify TikTok icon visibility in Philippines locale footer', () => {
  let footerPage;

  test.beforeEach(async ({ page }) => {
    footerPage = new FooterPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.philippines}`);
  });

  test('should display TikTok icon in Philippines locale', async ({ page }) => {
    await footerPage.scrollToFooter();
    const isVisible = await footerPage.isTikTokIconVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should be visible in footer section', async ({ page }) => {
    await footerPage.scrollToFooter();
    await expect(loc.footer(page)).toBeVisible();
    await expect(loc.tiktokIcon(page)).toBeVisible();
  });
});