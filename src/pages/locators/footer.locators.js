const locators = {
  footer: (page) => page.locator('[data-testid="footer"], footer, .footer').first(),
  socialMediaSection: (page) => page.locator('[data-testid="social-media"], .social-icons, .social-media').first(),
  tiktokIcon: (page) => page.locator('[data-testid="tiktok-icon"], a[href*="tiktok"], .tiktok-icon').first(),
  instagramIcon: (page) => page.locator('[data-testid="instagram-icon"], a[href*="instagram"]').first(),
  youtubeIcon: (page) => page.locator('[data-testid="youtube-icon"], a[href*="youtube"]').first(),
  facebookIcon: (page) => page.locator('[data-testid="facebook-icon"], a[href*="facebook"]').first(),
  allSocialIcons: (page) => page.locator('[data-testid="social-media"] a, .social-icons a')
};

module.exports = locators;