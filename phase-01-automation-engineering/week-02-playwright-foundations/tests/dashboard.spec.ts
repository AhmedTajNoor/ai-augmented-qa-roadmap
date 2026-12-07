import { test } from './fixtures/authenticated';
import { DashboardPage } from '../pages/DashboardPage';

test('TC-DASH-001: Verify Admin Dashboard', async ({
  authenticatedPage,
}) => {
  const baseURL = process.env.STAGING_BASE_URL!;

  const dashboardPage = new DashboardPage(authenticatedPage);

  await dashboardPage.verifyDashboardLoaded(baseURL);
  await dashboardPage.verifyDashboardWidgets();
});