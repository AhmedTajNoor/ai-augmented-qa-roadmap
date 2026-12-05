
import { test, expect } from '@playwright/test';

test('TC-LOGIN-001: verify required field validation on empty submission', async ({ page }) => {

    await page.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

    const username = page.locator('[data-test-id="user_name"]');
    const password = page.locator('[data-test-id="password"]');
    const loginButton = page.locator('[data-test-id="sign-in-btn"]');

    // Verify login form is visible
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(loginButton).toBeEnabled();

    // Submit empty form
    await loginButton.click();

    // Verify required field validation
    await expect(page.getByText('This field is required')).toBeVisible();
    await expect(page.getByText('Password is Required')).toBeVisible();

    // Verify user remains on login page
    await expect(page).toHaveURL(/\/login$/);
});

test('TC-LOGIN-002: verify password validation when username is provided', async ({ page }) => {

    await page.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

    const username = page.locator('[data-test-id="user_name"]');
    const password = page.locator('[data-test-id="password"]');
    const loginButton = page.locator('[data-test-id="sign-in-btn"]');

    // Enter username only
    await username.fill('qa.test@example.com');

    // Verify username is filled and password is empty
    await expect(username).toHaveValue('qa.test@example.com');
    await expect(password).toHaveValue('');

    // Submit form
    await loginButton.click();
    await expect(page.getByText('This field is required')).not.toBeVisible();
    // Verify password required validation
    await expect(page.getByText('Password is Required')).toBeVisible();

    // Verify user remains on login page
    await expect(page).toHaveURL(/\/login$/);
});

test('TC-LOGIN-003: verify username validation when password is provided', async ({ page }) => {

  await page.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

  const username = page.locator('[data-test-id="user_name"]');
  const password = page.locator('[data-test-id="password"]');
  const loginButton = page.locator('[data-test-id="sign-in-btn"]');

  // Enter password only
  await password.fill('TestPassword123!');

  // Verify field values
  await expect(username).toHaveValue('');
  await expect(password).toHaveValue('TestPassword123!');

  // Submit form
  await loginButton.click();

  // Verify username required validation
  await expect(page.getByText('This field is required')).toBeVisible();

  // Verify password required validation is not displayed
  await expect(page.getByText('Password is Required')).not.toBeVisible();

  // Verify user remains on login page
  await expect(page).toHaveURL(/\/login$/);
});


test('TC-LOGIN-004: investigate authentication with populated fields', async ({ page }) => {

  await page.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

  const username = page.locator('[data-test-id="user_name"]');
  const password = page.locator('[data-test-id="password"]');
  const loginButton = page.locator('[data-test-id="sign-in-btn"]');

  // Enter invalid test credentials
  await username.fill('qa.test@example.com');
  await password.fill('TestPassword123!');

  // Verify field values
  await expect(username).toHaveValue('qa.test@example.com');
  await expect(password).toHaveValue('TestPassword123!');

  // Verify required-field errors are not displayed
  await expect(page.getByText('This field is required')).not.toBeVisible();
  await expect(page.getByText('Password is Required')).not.toBeVisible();

  // Register response listener BEFORE clicking
  const responsePromise = page.waitForResponse(response =>
    (response.url().toLowerCase().includes('login') ||
     response.url().toLowerCase().includes('auth')) &&
    response.request().method() === 'POST'
  );

  // Submit only once
  await loginButton.click();

  // Capture API response
  const response = await responsePromise;

  console.log('API URL:', response.url());
  console.log('API Status:', response.status());
  console.log('API Response Body:', await response.text());

  console.log('Request Method:', response.request().method());

  // Observe application behavior
  console.log('URL after submission:', page.url());
  console.log('Page text:', await page.locator('body').innerText());

});

