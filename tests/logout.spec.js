import { test } from '@playwright/test'
import { LoginPage } from '../pages/loginpage'
import { LogoutPage } from '../pages/logoutpage'
import data from '../utils/logincredentials.json'

const validUserName = data.validUserName
const validPassword = data.validPassword


test('10.  Login with valid credentials -> Logout', async ({ page }) => {




    const loginPage = new LoginPage(page)
    const logoutPage = new LogoutPage(page)

    await loginPage.navigateToApp()
    await loginPage.login(validUserName, validPassword)
    await logoutPage.logout()
    await logoutPage.verifyIfUserIsLoggedOut()

})


// intitliasze git : git init 
// to check status : git status (which all code we need to push to git)
//