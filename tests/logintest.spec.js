import { test } from '@playwright/test'
import { LoginPage } from '../pages/loginpage'
import data from '../utils/logincredentials.json'

const validUserName = data.validUserName
const validPassword = data.validPassword
const invalidUserName = data.invalidUsername
const invalidPassword = data.invalidPassword

let loginPage

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.navigateToApp()

})

test('3. Verify login with valid credentials', async ({ page }) => {

    await loginPage.login(validUserName, validPassword)
    await loginPage.verifyIfUserIsLoggedIn()

})

test('4. Verify login with invalid username and valid password', async ({ page }) => {

    await loginPage.loginWithExpectingAlert(invalidUserName, validPassword, 'User does not exist.')

})

test('5. Verify login with valid username and invalid password', async ({ page }) => {

    await loginPage.loginWithExpectingAlert(validUserName, invalidPassword, 'Wrong password.')

})

test('6. Verify login with invalid username and invalid password', async ({ page }) => {

    await loginPage.loginWithExpectingAlert(invalidUserName, invalidPassword, 'User does not exist.')

})

