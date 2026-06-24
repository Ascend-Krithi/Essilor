const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-52: Verify real-time character counter visibility for Title field', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should display character counter next to Title field', async ({ page }) => {
    await expect(loc.titleCharCounter(page)).toBeVisible();
  });

  test('should show format like 0/75', async ({ page }) => {
    const counterText = await metadataPage.getTitleCharCount();
    expect(counterText).toMatch(/\d+\/75/);
  });

  test('should show initial value as 0/75', async ({ page }) => {
    const counterText = await metadataPage.getTitleCharCount();
    expect(counterText).toContain('0/75');
  });
});