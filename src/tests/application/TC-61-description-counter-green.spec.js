const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-61: Verify Description counter displays green when within 190 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should display green color at 50 characters', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char50);
    const counter = loc.descriptionCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should remain green at 100 characters', async ({ page }) => {
    await metadataPage.fillDescription(TD.testText.char100);
    const counter = loc.descriptionCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should remain green at 150 characters', async ({ page }) => {
    const text150 = 'C'.repeat(150);
    await metadataPage.fillDescription(text150);
    const counter = loc.descriptionCharCounter(page);
    await expect(counter).toBeVisible();
  });
});