const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-64: Verify Title field mandatory validation in English language', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should prevent submission with empty Title', async ({ page }) => {
    await metadataPage.fillDescription('Valid description');
    await metadataPage.clickSave();
    await expect(loc.titleValidationError(page)).toBeVisible();
  });

  test('should display error message for empty Title', async ({ page }) => {
    await metadataPage.fillDescription('Valid description');
    await metadataPage.clickSave();
    const errorText = await metadataPage.getValidationError();
    expect(errorText).toBeTruthy();
  });

  test('should block form submission', async ({ page }) => {
    await metadataPage.fillDescription('Valid description');
    await metadataPage.clickSave();
    await expect(loc.validationError(page)).toBeVisible();
  });
});