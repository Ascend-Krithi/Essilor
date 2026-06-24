const loc = require('./locators/footer.locators');

class FooterPage {
  constructor(page) {
    this.page = page;
  }

  async scrollToFooter() {
    await loc.footer(this.page).scrollIntoViewIfNeeded();
  }

  async isTikTokIconVisible() {
    try {
      return await loc.tiktokIcon(this.page).isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  async getTikTokIconPosition() {
    const icons = await loc.allSocialIcons(this.page).all();
    for (let i = 0; i < icons.length; i++) {
      const href = await icons[i].getAttribute('href');
      if (href && href.includes('tiktok')) {
        return i + 1;
      }
    }
    return -1;
  }

  async clickTikTokIcon() {
    await loc.tiktokIcon(this.page).click();
  }

  async getTikTokIconHref() {
    return await loc.tiktokIcon(this.page).getAttribute('href');
  }

  async getTikTokIconTarget() {
    return await loc.tiktokIcon(this.page).getAttribute('target');
  }

  async hoverTikTokIcon() {
    await loc.tiktokIcon(this.page).hover();
  }

  async getSocialIconsCount() {
    return await loc.allSocialIcons(this.page).count();
  }
}

module.exports = FooterPage;