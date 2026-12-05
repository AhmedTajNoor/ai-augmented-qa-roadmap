import { test as base, expect, type Page } from '@playwright/test';

type TestFixtures = {
  loginPage: Page;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {

    // Setup
    await page.goto(
      'https://trms.rn-fe-stage.hq.kuiperz.dev/login'
    );

    // Provide fixture to the test
    await use(page);

    // Teardown
    console.log('Login page test completed');
  },
});

export { expect };