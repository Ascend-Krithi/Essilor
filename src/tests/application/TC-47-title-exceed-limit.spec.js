const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-47: Verify Title field prevents input exceeding 75 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should prevent entry beyond 75 characters', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char76);
    const titleValue = await metadataPage.getTitleValue();
    expect(titleValue.length).toBeLessThanOrEqual(TD.characterLimits.title);
  });

  test('should block additional characters at 100 character attempt', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char100);
    const titleValue = await metadataPage.getTitleValue();
    expect(titleValue.length).toBeLessThanOrEqual(TD.characterLimits.title);
  });

  test('should display error or restriction message', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char76);
    await metadataPage.clickSave();
    const errorVisible = await page.locator('[data-testid="validation-error"]').isVisible();
    expect(errorVisible).toBeTruthy();
  });
});