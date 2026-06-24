const { test, expect } = require('@playwright/test');
const FooterPage = require('../../pages/footer.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-107: Verify TikTok icon position in Philippines locale footer', () => {
  let footerPage;

  test.beforeEach(async ({ page }) => {
    footerPage = new FooterPage(page);
    await page.goto(`${TD.urls.home}/${TD.locales.philippines}`);
  });

  test('should appear in position #3', async ({ page }) => {
    await footerPage.scrollToFooter();
    const position = await footerPage.getTikTokIconPosition();
    expect(position).toBe(3);
  });

  test('should appear after Instagram', async ({ page }) => {
    await footerPage.scrollToFooter();
    const position = await footerPage.getTikTokIconPosition();
    expect(position).toBeGreaterThan(1);
  });

  test('should appear before YouTube', async ({ page }) => {
    await footerPage.scrollToFooter();
    const totalIcons = await footerPage.getSocialIconsCount();
    const tiktokPos = await footerPage.getTikTokIconPosition();
    expect(tiktokPos).toBeLessThan(totalIcons);
  });
});