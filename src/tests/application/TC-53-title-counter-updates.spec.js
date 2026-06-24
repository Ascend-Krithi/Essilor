const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');

test.describe('TC-53: Verify real-time character counter updates dynamically for Title field', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should update counter as Hello is typed', async ({ page }) => {
    await metadataPage.fillTitle('Hello');
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('5');
  });

  test('should update counter to 11 for Hello World', async ({ page }) => {
    await metadataPage.fillTitle('Hello World');
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('11');
  });

  test('should update in real-time without delay', async ({ page }) => {
    await metadataPage.fillTitle('Test');
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('4');
  });
});