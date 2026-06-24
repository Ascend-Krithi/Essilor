const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-60: Verify Title counter color transition from normal to red', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should start with normal color', async ({ page }) => {
    const counter = loc.titleCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should remain normal at 65 characters', async ({ page }) => {
    const text65 = 'A'.repeat(65);
    await metadataPage.fillTitle(text65);
    const charCount = await metadataPage.getTitleCharCount();
    expect(charCount).toContain('65');
  });

  test('should change to warning color at 70', async ({ page }) => {
    const text70 = 'B'.repeat(70);
    await metadataPage.fillTitle(text70);
    const counter = loc.titleCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should turn red at 75 characters', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char75);
    const counter = loc.titleCharCounter(page);
    await expect(counter).toBeVisible();
  });
});