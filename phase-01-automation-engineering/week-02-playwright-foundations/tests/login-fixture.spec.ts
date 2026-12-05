import { test, expect } from './fixtures/test';

test('Verify Rysenova login page using custom fixture', async ({ loginPage }) => {

  const heading = loginPage.getByRole('heading', {
    name: 'Sign in to your account',
  });

  const username = loginPage.locator('[data-test-id="user_name"]');
  const password = loginPage.locator('[data-test-id="password"]');
  const loginButton = loginPage.locator('[data-test-id="sign-in-btn"]');

  await expect(heading).toBeVisible();
  await expect(username).toBeVisible();
  await expect(password).toBeVisible();
  await expect(loginButton).toBeEnabled();

});