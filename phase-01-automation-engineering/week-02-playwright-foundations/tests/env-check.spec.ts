import { test, expect } from '@playwright/test';

test('Verify staging environment configuration', async () => {
  const email = process.env.STAGING_ADMIN_EMAIL;
  const password = process.env.STAGING_ADMIN_PASSWORD;

  expect(email, 'Staging email is missing').toBeTruthy();
  expect(password, 'Staging password is missing').toBeTruthy();

  console.log('Staging email configured:', Boolean(email));
  console.log('Staging password configured:', Boolean(password));
});