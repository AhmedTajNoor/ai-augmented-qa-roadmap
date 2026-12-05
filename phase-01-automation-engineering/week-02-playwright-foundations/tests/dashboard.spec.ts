
import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('TC-DASH-001: Verify Admin Dashboard', async ({ page }) => {
  const baseURL = process.env.STAGING_BASE_URL!;
  const email = process.env.STAGING_ADMIN_EMAIL!;
  const password = process.env.STAGING_ADMIN_PASSWORD!;

  // Initialize Page Objects
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

// Login
await loginPage.navigate(baseURL);
await loginPage.verifyLoginPageLoaded();
await loginPage.login(email, password);

// Verify dashboard
await dashboardPage.verifyDashboardLoaded(baseURL);
await dashboardPage.verifyDashboardWidgets();
});
