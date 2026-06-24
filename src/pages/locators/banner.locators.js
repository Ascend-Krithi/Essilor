const locators = {
  topBannerFirst: (page) => page.locator('[data-testid="top-banner-1"], .top-banner:first-of-type, .banner-vision-test').first(),
  topBannerSecond: (page) => page.locator('[data-testid="top-banner-2"], .top-banner:nth-of-type(2), .banner-lens-designer').first(),
  allTopBanners: (page) => page.locator('[data-testid^="top-banner"], .top-banner'),
  mainNavigation: (page) => page.locator('[data-testid="main-nav"], nav.main-navigation, header nav').first()
};

module.exports = locators;