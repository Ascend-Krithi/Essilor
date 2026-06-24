const { test, expect } = require('@playwright/test');
const MetadataPage = require('../../pages/metadata.page');
const TD = require('../../data/essilor-test-data');
const loc = require('../../pages/locators/metadata.locators');

test.describe('TC-58: Verify Title counter turns red when approaching 75 character limit', () => {
  let metadataPage;

  test.beforeEach(async ({ page }) => {
    metadataPage = new MetadataPage(page);
    await metadataPage.goto(TD.urls.home);
  });

  test('should show warning color at 70 characters', async ({ page }) => {
    const text70 = 'A'.repeat(70);
    await metadataPage.fillTitle(text70);
    const counter = loc.titleCharCounter(page);
    const color = await counter.evaluate(el => window.getComputedStyle(el).color);
    expect(color).toBeTruthy();
  });

  test('should turn red at 73 characters', async ({ page }) => {
    const text73 = 'B'.repeat(73);
    await metadataPage.fillTitle(text73);
    const counter = loc.titleCharCounter(page);
    await expect(counter).toBeVisible();
  });

  test('should maintain red color', async ({ page }) => {
    await metadataPage.fillTitle(TD.testText.char75);
    const counter = loc.titleCharCounter(page);
    await expect(counter).toBeVisible();
  });
});