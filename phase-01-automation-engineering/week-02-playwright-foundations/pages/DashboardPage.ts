
import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {
  private readonly dashboardHeading: Locator;
  private readonly myTeamsHeading: Locator;
  private readonly myPeersHeading: Locator;
  private readonly upcomingBirthdaysHeading: Locator;
  private readonly upcomingHolidayHeading: Locator;

  constructor(private readonly page: Page) {
    this.dashboardHeading = page.getByRole('heading', {
      name: 'Hi, Admin Tiramisu',
    });

    this.myTeamsHeading = page.getByRole('heading', {
      name: 'My Teams',
    });

    this.myPeersHeading = page.getByRole('heading', {
      name: 'My Peers',
    });

    this.upcomingBirthdaysHeading = page.getByRole('heading', {
      name: 'Upcoming Birthdays',
    });

    this.upcomingHolidayHeading = page.getByRole('heading', {
      name: 'Upcoming Holiday',
    });
  }

  async verifyDashboardLoaded(baseURL: string): Promise<void> {
    await expect(this.page).toHaveURL(
      `${baseURL}/dashboard/my-space`
    );

    await expect(this.dashboardHeading).toBeVisible();
  }

  async verifyDashboardWidgets(): Promise<void> {
    await expect(this.myTeamsHeading).toBeVisible();
    await expect(this.myPeersHeading).toBeVisible();
    await expect(this.upcomingBirthdaysHeading).toBeVisible();
    await expect(this.upcomingHolidayHeading).toBeVisible();
  }
}
