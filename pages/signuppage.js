import { expect } from "playwright/test"

export class SignupPage {

    constructor(page) {

        this.page = page

        this.signUpButton = page.locator('#signin2')
        this.UsernameInput = page.locator('#sign-username')
        this.passwordInput = page.locator('#sign-password')
        this.submitSignUpButton = page.getByRole('button', { name: 'Sign up' })
        this.closeButton = page.getByRole('dialog', { name: 'Sign up' }).getByText('Close')

    }

    async navigateToApp() {

        await this.page.goto('https://www.demoblaze.com/')
    }

    async signUpData(userName, password) {

        await this.signUpButton.click()
        await this.UsernameInput.fill(userName)
        await this.passwordInput.fill(password)

    }

    async signUp() {

        await this.submitSignUpButton.click()

    }

    async signUpClose() {

        await this.closeButton.click();

    }

    async alertHandling() {

        this.page.on('dialog', async dialogbox => {
            expect(dialogbox.message()).toBe('Sign up successful.')
            await dialogbox.accept()
        })
    }

    async verifySignUpPageAssertion() {

        await expect(this.page.locator('#signInModalLabel')).toHaveText('Sign up')
        await expect(this.page).toHaveURL('https://www.demoblaze.com/')
        await expect(this.page).toHaveTitle('STORE')
        await expect(this.page.locator('#signInModal')).toBeVisible()

    }

    async verifySignUpPageAssertionForClose() {

        await expect(this.page.locator('#sign-username')).toHaveAttribute('id', 'sign-username')
        await expect(this.page.locator('#signin2')).toBeVisible()
        await expect(this.page.locator('#signInModal')).toBeHidden({timeout:15000})

    }

}