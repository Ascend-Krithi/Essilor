module.exports = {
  homeTab: (page) => page.locator('[data-testid="home-tab"]').or(page.getByRole('tab', { name: /home/i })).or(page.locator('[aria-label="Home"]')).first(),
  profileTab: (page) => page.locator('[data-testid="profile-tab"]').or(page.getByRole('tab', { name: /profile/i })).or(page.locator('[aria-label="Profile"]')).first(),
  sendMoneyOption: (page) => page.locator('[data-testid="send-money"]').or(page.getByRole('button', { name: /send money/i })).or(page.getByText(/send money/i)).first(),
  dashboardContent: (page) => page.locator('[data-testid="dashboard-content"]').or(page.locator('.dashboard-container')).first(),
  userInfo: (page) => page.locator('[data-testid="user-info"]').or(page.locator('.user-info')).first(),
  balance: (page) => page.locator('[data-testid="balance"]').or(page.locator('.balance-amount')).first()
};