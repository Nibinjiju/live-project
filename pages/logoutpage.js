import { expect } from '@playwright/test'

export class LogoutPage {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */

    constructor(page) {

        this.page = page
        this.loginButton = page.locator('#login2')
        this.logoutButton = page.locator('#logout2')
        this.welcomeMessage = page.locator('#nameofuser')
    }

    async logout() {

        await this.logoutButton.click()

    }

    async verifyIfUserIsLoggedOut() {

        await expect(this.welcomeMessage).toBeHidden()
        await expect(this.loginButton).toBeVisible()

    }
}