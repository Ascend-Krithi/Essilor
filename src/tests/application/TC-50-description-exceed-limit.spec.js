const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-50: Verify Description field prevents input exceeding 190 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should prevent entry beyond 190 characters', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char191);
    const descValue = await metadataPage.getDescriptionValue();
    expect(descValue.length).toBeLessThanOrEqual(TD.characterLimits.description);
  });

  test('should block additional characters at 250 character attempt', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char250);
    const descValue = await metadataPage.getDescriptionValue();
    expect(descValue.length).toBeLessThanOrEqual(TD.characterLimits.description);
  });

  test('should display error or restriction message', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char191);
    await metadataPage.clickSave();
    const errorVisible = await page.locator('[data-testid="validation-error"]').isVisible();
    expect(errorVisible).toBeTruthy();
  });
});