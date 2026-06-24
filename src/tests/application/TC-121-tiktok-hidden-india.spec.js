const { test, expect } = require('@playwright/test');
const FooterPage = require('../../pages/footer.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/footer.locators');

test.describe('TC-121: Verify TikTok icon is hidden for India locale', () => {
  let footerPage;

  test.beforeEach(async ({ page }) => {
    footerPage = new FooterPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.india}`);
  });

  test('should not display TikTok icon in India locale', async ({ page }) => {
    await footerPage.scrollToFooter();
    const isVisible = await footerPage.isTikTokIconVisible();
    expect(isVisible).toBeFalsy();
  });

  test('should show other social media icons', async ({ page }) => {
    await footerPage.scrollToFooter();
    await expect(loc.socialMediaSection(page)).toBeVisible();
  });

  test('should not have TikTok elements in page source', async ({ page }) => {
    await footerPage.scrollToFooter();
    const tiktokCount = await page.locator('a[href*="tiktok"]').count();
    expect(tiktokCount).toBe(0);
  });
});