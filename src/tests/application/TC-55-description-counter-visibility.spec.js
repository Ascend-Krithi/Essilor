const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-55: Verify real-time character counter visibility for Description field', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should display character counter next to Description field', async ({ page }) => {
    await expect(loc.descriptionCharCounter(page)).toBeVisible();
  });

  test('should show format like 0/190', async ({ page }) => {
    const counterText = await metadataPage.getDescriptionCharCount();
    expect(counterText).toMatch(/\d+\/190/);
  });

  test('should show initial value as 0/190', async ({ page }) => {
    const counterText = await metadataPage.getDescriptionCharCount();
    expect(counterText).toContain('0/190');
  });
});