
import { type Page, type Locator, expect } from '@playwright/test';

export class LoginPage {
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly signInButton: Locator;

    constructor(private readonly page: Page) {
        
        // Initialize locators after receiving the page
        this.usernameInput = this.page.locator(
            '[data-test-id="user_name"]'
        );

        this.passwordInput = this.page.locator(
            '[data-test-id="password"]'
        );

        this.signInButton = this.page.locator(
            '[data-test-id="sign-in-btn"]'
        );
    }
    async verifyLoginPageLoaded(): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.signInButton).toBeEnabled();
    }
    // Actions
    async navigate(baseURL: string): Promise<void> {
        await this.page.goto(`${baseURL}/login`);
    }

    async login(email: string, password: string): Promise<void> {
        await this.usernameInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

}
