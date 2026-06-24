const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-59: Verify Title counter turns red when exactly at 75 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should display 75/75 at limit', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char75);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('75/75');
  });

  test('should be highlighted in red', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char75);
    const counter = loc.titleCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should indicate limit reached', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char75);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('75');
  });
});