import { expect } from '@playwright/test'

export class PurchasePage {
    /**
   * 
   * @param {import('@playwright/test').Page} page 
   */

    constructor(page) {

        this.page = page

        //Home Page
        this.productTitle = page.locator('.card-title a')
        this.categoryName = page.locator('.list-group-item')

        //Product Page
        this.addToCartButton = page.locator('.btn.btn-success.btn-lg')

        //purchasePage
        this.cartButton = page.locator('#cartur')
        this.cartProductRows =page.locator('#tbodyid tr')
        this.cartTotal =page.locator('#totalp')

        // Purchase Modal
        this.placeorderButton = page.getByRole('button', { name: 'Place Order' })
        this.purchaseName = page.locator('#name')
        this.purchaseCountry = page.locator('#country')
        this.purchaseCity = page.locator('#city')
        this.purchaseYear = page.getByText('Year:')
        this.purchaseMonth = page.getByLabel('Month:')
        this.purchaseCreditCardNum = page.locator('#card')
        this.purchaseButton = page.locator('button[onclick="purchaseOrder()"]')
       
        // Purchase Confirmation Button
        this.purchaseConfirmationButton = page.locator('.confirm.btn.btn-lg.btn-primary')

    }

    async selectProductViaCategory(category, productName) {

        await this.categoryName.filter({ hasText: category }).click()
        const product = this.productTitle.filter({ hasText: productName })
        await expect(product).toBeVisible()
        await product.click()

    }

    async addToCartAndAcceptAlert(dialogboxMessage) {

        const dialogPromise = this.page.waitForEvent('dialog')
        await this.addToCartButton.click()
        const dialog = await dialogPromise
        expect(dialog.type()).toBe('alert')
        expect(dialog.message()).toBe(dialogboxMessage)
        await dialog.accept()

    }

    async cartPageAndCheckout(productName) {

        await this.cartButton.click()

        const productRow = this.cartProductRows.filter({ hasText: productName }).first()
        await expect(productRow).toBeVisible()
        await expect(this.cartTotal).toHaveText(/^\d+$/)
     
        await this.placeorderButton.click()

    }

    async placeOrderDetails(data) {

        await this.purchaseName.fill(data.name)
        await this.purchaseCountry.fill(data.country)
        await this.purchaseCity.fill(data.city)
        await this.purchaseCreditCardNum.fill(data.creditCardNUm)
        await this.purchaseMonth.fill(data.Month)
        await this.purchaseYear.fill(data.year)
        await this.purchaseButton.click()

    }

    async closePurchaseConfirmation() {

        await this.purchaseConfirmationButton.click()
    }

    async logout() {

        await this.logoutButton.click()

    }

    async verifyDetailsOfProduct(productName, moreInfo) {

        await expect(this.page.locator('.product-image')).toBeVisible()
        await expect(this.page.locator('.name')).toHaveText(productName)
        await expect(this.page.locator('#more-information')).toContainText(moreInfo)

    }

    async verifyProductPurchase() {

        await expect(this.page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible()
        await expect(this.page.locator('.lead.text-muted')).toBeVisible()

    }

    async clearCart() {
    await this.cartButton.click()

    const rows = this.page.locator('#tbodyid tr')

    while (await rows.count() > 0) {
        await rows.first().locator('a').click()
    }

    await expect(rows).toHaveCount(0)
}
}
