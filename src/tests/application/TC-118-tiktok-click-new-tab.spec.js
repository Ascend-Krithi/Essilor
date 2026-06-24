const { test, expect } = require('@playwright/test');
const FooterPage = require('../../pages/footer.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-118: Verify TikTok icon click opens new tab with correct URL', () => {
  let footerPage;

  test.beforeEach(async ({ page }) => {
    footerPage = new FooterPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.philippines}`);
  });

  test('should have target attribute set to _blank', async ({ page }) => {
    await footerPage.scrollToFooter();
    const target = await footerPage.getTikTokIconTarget();
    expect(target).toBe('_blank');
  });

  test('should open new tab when clicked', async ({ page, context }) => {
    await footerPage.scrollToFooter();
    const pagePromise = context.waitForEvent('page');
    await footerPage.clickTikTokIcon();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    expect(newPage.url()).toContain('tiktok.com');
    await newPage.close();
  });

  test('should navigate to correct TikTok URL', async ({ page }) => {
    await footerPage.scrollToFooter();
    const href = await footerPage.getTikTokIconHref();
    expect(href).toBe(TD.socialMedia.tiktokUrl);
  });
});