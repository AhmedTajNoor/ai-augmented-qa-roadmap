
import { test, expect } from '@playwright/test';

test('verify Rysenova login page elements', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

  // Identify login page elements
  const username = page.locator('[data-test-id="user_name"]');
  const password = page.locator('[data-test-id="password"]');
  const loginButton = page.locator('[data-test-id="sign-in-btn"]');

  // Verify elements are visible
  await expect(username).toBeVisible();
  await expect(password).toBeVisible();
  await expect(loginButton).toBeVisible();
});
