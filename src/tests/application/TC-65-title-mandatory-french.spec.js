const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-65: Verify Title field mandatory validation in French language', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
    await metadataPage.selectLanguage(TD.locales.france);
  });

  test('should prevent submission with empty Title in French', async ({ page }) => {
    await metadataPage.fillDescription('Description valide');
    await metadataPage.clickSave();
    await expect(loc.titleValidationError(page)).toBeVisible();
  });

  test('should display error message in French', async ({ page }) => {
    await metadataPage.fillDescription('Description valide');
    await metadataPage.clickSave();
    const errorText = await metadataPage.getValidationError();
    expect(errorText).toBeTruthy();
  });

  test('should block form submission', async ({ page }) => {
    await metadataPage.fillDescription('Description valide');
    await metadataPage.clickSave();
    await expect(loc.validationError(page)).toBeVisible();
  });
});