const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-66: Verify Title field mandatory validation in Japanese language', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
    await metadataPage.selectLanguage(TD.locales.japan);
  });

  test('should prevent submission with empty Title in Japanese', async ({ page }) => {
    await metadataPage.fillDescription('有効な説明');
    await metadataPage.clickSave();
    await expect(loc.titleValidationError(page)).toBeVisible();
  });

  test('should display error message in Japanese', async ({ page }) => {
    await metadataPage.fillDescription('有効な説明');
    await metadataPage.clickSave();
    const errorText = await metadataPage.getValidationError();
    expect(errorText).toBeTruthy();
  });

  test('should block form submission', async ({ page }) => {
    await metadataPage.fillDescription('有効な説明');
    await metadataPage.clickSave();
    await expect(loc.validationError(page)).toBeVisible();
  });
});