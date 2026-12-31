import { expect } from '@playwright/test'

export class LoginPage {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */

    constructor(page) {

        this.page = page

         //Login
        this.loginButton = page.locator('#login2')
        this.loginusername = page.locator('#loginusername')
        this.loginPassword = page.locator('#loginpassword')
        this.submitLoginButton = page.locator('button[onclick="logIn()"]')
        this.welcomeMessage = page.locator('#nameofuser')

    }

    async navigateToApp() {

        await this.page.goto('https://www.demoblaze.com/')
    }

    async login(userName, password) {

        await this.loginButton.click()
        await this.loginusername.fill(userName)
        await this.loginPassword.fill(password)
        await this.submitLoginButton.click()

    }

    async loginWithExpectingAlert(userName, password, dialogboxMessage) {

        await this.loginButton.click()
        await this.loginusername.fill(userName)
        await this.loginPassword.fill(password)

    
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.submitLoginButton.click()

        // 2. Wait for the dialog to actually appear and run your assertions

        const dialogbox = await dialogPromise
     
        expect(dialogbox.type()).toBe('alert')
        expect(dialogbox.message()).toBe(dialogboxMessage)
        
        await dialogbox.accept()
    

    }

    async verifyIfUserIsLoggedIn() {

        await expect(this.page.locator('#logInModal')).toBeHidden({timeout:15000});
        await expect(this.page.locator('#nameofuser')).toBeVisible({ timeout: 10000 })
        await expect(this.page.locator('#nameofuser')).toHaveText("Welcome NibinKurian")//.toHaveText(`Welcome ${userName}`)
        await expect(this.page.locator('#logout2')).toContainText('Log out')

    }
}