const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-67: Verify Description field mandatory validation in English language', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should prevent submission with empty Description', async ({ page }) => {
    await metadataPage.fillTitle('Valid title');
    await metadataPage.clickSave();
    await expect(loc.descriptionValidationError(page)).toBeVisible();
  });

  test('should display error message for empty Description', async ({ page }) => {
    await metadataPage.fillTitle('Valid title');
    await metadataPage.clickSave();
    const errorText = await metadataPage.getValidationError();
    expect(errorText).toBeTruthy();
  });

  test('should block form submission', async ({ page }) => {
    await metadataPage.fillTitle('Valid title');
    await metadataPage.clickSave();
    await expect(loc.validationError(page)).toBeVisible();
  });
});