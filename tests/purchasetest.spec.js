import { test, expect } from '@playwright/test'
import { PurchasePage } from '../pages/purchasepag'
import { LoginPage } from '../pages/loginpage'
import data from '../utils/logincredentials.json'
import purchaseData from '../utils/purchasedetails.json'


const validUserName = data.validUserName
const validPassword = data.validPassword

test.beforeEach(async ({ page }) => {

    const loginpage = new LoginPage(page)
    await loginpage.navigateToApp()
    await loginpage.login(validUserName, validPassword)
    await loginpage.verifyIfUserIsLoggedIn()

})


test('8. Login -> Phones-> Add to Cart -> Add details -> Purchase', async ({ page }) => {

    const purchasePage = new PurchasePage(page)
     
    await purchasePage.clearCart()
    await purchasePage.selectProductViaCategory('Phones', 'Iphone 6 32gb')
    await purchasePage.verifyDetailsOfProduct('Iphone 6 32gb', 't comes with 1GB of RAM')
    await purchasePage.addToCartAndAcceptAlert('Product added.')

    await purchasePage.cartPageAndCheckout('Iphone 6 32gb')


    await purchasePage.placeOrderDetails(purchaseData[0])
    await purchasePage.verifyProductPurchase()
    await purchasePage.closePurchaseConfirmation()

})


test('9. Login -> Monitor-> Add to Cart -> Add details -> Purchase', async ({ page }) => {

    const purchasePage = new PurchasePage(page)

    await purchasePage.clearCart()
    await purchasePage.selectProductViaCategory('Monitors', 'Apple monitor 24')
    await purchasePage.verifyDetailsOfProduct('Apple monitor 24', 'LED Cinema Display features a 27-inch glossy ')
    await purchasePage.addToCartAndAcceptAlert('Product added.')

    await purchasePage.cartPageAndCheckout('Apple monitor 24')

    await purchasePage.placeOrderDetails(purchaseData[1])
    await purchasePage.verifyProductPurchase()
    await purchasePage.closePurchaseConfirmation()

})

