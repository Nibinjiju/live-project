 import { expect } from '@playwright/test'


 export class AddToCart {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     */

    constructor(page) {

        this.page=page
        
         //Home Page
        this.productTitle = page.locator('.card-title a')
      
        //Product Page
        this.addToCartButton = page.locator('.btn.btn-success.btn-lg')

        

    }
 
 
 async selectProduct(productName) {

       const product=this.productTitle.filter({ hasText: productName })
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

}