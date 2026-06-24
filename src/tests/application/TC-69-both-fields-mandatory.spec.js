const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-69: Verify both Title and Description fields mandatory validation when both empty', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should prevent submission with both fields empty', async ({ page }) => {
    await metadataPage.clickSave();
    await expect(loc.validationError(page)).toBeVisible();
  });

  test('should display error messages for both fields', async ({ page }) => {
    await metadataPage.clickSave();
    await expect(loc.titleValidationError(page)).toBeVisible();
    await expect(loc.descriptionValidationError(page)).toBeVisible();
  });

  test('should block form submission', async ({ page }) => {
    await metadataPage.clickSave();
    await expect(loc.validationError(page)).toBeVisible();
  });

  test('should highlight both fields with errors', async ({ page }) => {
    await metadataPage.clickSave();
    await expect(loc.titleValidationError(page)).toBeVisible();
    await expect(loc.descriptionValidationError(page)).toBeVisible();
  });
});