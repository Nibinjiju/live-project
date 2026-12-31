import { test } from '@playwright/test'
import { LoginPage } from '../pages/loginpage'
import { AddToCart } from '../pages/addtocartpage'
import data from '../utils/logincredentials.json'


test('7.Login -> product ->  Add to Cart -> Click "ok" on the popup', async ({ page }) => {

    const validUserName = data.validUserName
    const validPassword = data.validPassword

    const loginPage = new LoginPage(page)
    const addToCartPage = new AddToCart(page)


    await loginPage.navigateToApp()
    await loginPage.login(validUserName, validPassword)

    await loginPage.verifyIfUserIsLoggedIn()
    await addToCartPage.selectProduct('Sony xperia z5')
    await addToCartPage.addToCartAndAcceptAlert('Product added.')

})