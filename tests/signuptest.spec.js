
import { test } from '@playwright/test'
import { SignupPage } from '../pages/signuppage'
import data from '../utils/signupcredentials.json'

test('1. Sign Up -> Enter Data -> Click Sign Up', async ({ page }) => {

    // Generate a unique username for every execution
    //const username = `${data.userName}${Date.now()}`
    const username = data.userName
    const password = data.password

    const sp = new SignupPage(page)
    await sp.navigateToApp()
    await sp.signUpData(username, password)

    await sp.verifySignUpPageAssertion()
    await sp.alertHandling()
    await sp.signUp()
    

})

test('2. Sign Up -> Enter Data -> Click Close', async ({ page }) => {

    const username = data.userName
    const password = data.password

    const sp = new SignupPage(page)
    await sp.navigateToApp()
    await sp.signUpData(username, password)

    await sp.signUpClose()
    await sp.verifySignUpPageAssertionForClose()
    

})