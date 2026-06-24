const loc = require('./locators/banner.locators');

class BannerPage {
  constructor(page) {
    this.page = page;
  }

  async isFirstBannerVisible() {
    return await loc.topBannerFirst(this.page).isVisible();
  }

  async isSecondBannerVisible() {
    return await loc.topBannerSecond(this.page).isVisible();
  }

  async getFirstBannerText() {
    return await loc.topBannerFirst(this.page).textContent();
  }

  async getSecondBannerText() {
    return await loc.topBannerSecond(this.page).textContent();
  }

  async clickFirstBanner() {
    await loc.topBannerFirst(this.page).click();
  }

  async clickSecondBanner() {
    await loc.topBannerSecond(this.page).click();
  }

  async getBannersCount() {
    return await loc.allTopBanners(this.page).count();
  }

  async getBannerOrder() {
    const banners = await loc.allTopBanners(this.page).all();
    const texts = [];
    for (const banner of banners) {
      texts.push(await banner.textContent());
    }
    return texts;
  }

  async isBannerAboveNavigation(bannerLocator) {
    const bannerBox = await bannerLocator.boundingBox();
    const navBox = await loc.mainNavigation(this.page).boundingBox();
    return bannerBox.y < navBox.y;
  }
}

module.exports = BannerPage;