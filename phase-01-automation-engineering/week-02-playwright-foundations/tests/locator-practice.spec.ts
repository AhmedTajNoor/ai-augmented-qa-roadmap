import { test, expect } from '@playwright/test';

test('verify Rysenova login page using locators', async ({ page }) => {

  await page.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

  // Locate page heading
  const heading = page.getByRole('heading', {
    name: 'Sign in to your account'
  });

  // Locate username field
  const username = page.locator(
    '[data-test-id="user_name"]'
  );

  // Locate password field
  const password = page.locator(
    '[data-test-id="password"]'
  );

  // Locate sign-in button
  const loginButton = page.locator(
    '[data-test-id="sign-in-btn"]'
  );

  // Assertions
  
  await expect(heading).toBeVisible();
  await expect(username).toBeVisible();
  await expect(password).toBeVisible();
  await expect(loginButton).toBeVisible();

  await expect(loginButton).toBeEnabled();
  // Additional assertions
await expect(username).toBeEnabled();

await expect(password).toBeEnabled();

await expect(password).toHaveAttribute('type', 'password');

});