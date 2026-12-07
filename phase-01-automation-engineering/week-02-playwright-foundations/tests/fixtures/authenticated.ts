import { test as base, expect, type Page } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    const baseURL = process.env.STAGING_BASE_URL!;
    const email = process.env.STAGING_ADMIN_EMAIL!;
    const password = process.env.STAGING_ADMIN_PASSWORD!;

    const loginPage = new LoginPage(page);

    await loginPage.navigate(baseURL);
    await loginPage.verifyLoginPageLoaded();
    await loginPage.login(email, password);

    await page.waitForURL(`${baseURL}/dashboard/my-space`);

    await use(page);

    // Playwright automatically cleans up the page after the test.
  },
});

export { expect };