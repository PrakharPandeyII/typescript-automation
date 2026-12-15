import {Page} from '@playwright/test';
import { productPageLocators} from '../locators/ProductPageLocators';


export class ProductPage {
  constructor(private page : Page)
  {

  }
  async logout()
  {
    await this.page.click(productPageLocators.settingIcon);
    await this.page.click(productPageLocators.logoutLink);
  }

  async openAboutPage()
  {
    await this.page.click(productPageLocators.settingIcon);
    await this.page.click(productPageLocators.aboutLink);
  }

  async valdiateAllProductsDisplayed()
  {   // store the locators in some variable and get the count of it
    const names = await this.page.locator(productPageLocators.productNames).allTextContents();   
    const productDescription = await this.page.locator(productPageLocators.productDescriptions).allTextContents();
    const prices = await this.page.locator(productPageLocators.productPrices).allTextContents();
    const addToCartBtn = await this.page.locator(productPageLocators.addToCartButtons).count();

    if(names.length==0)                      // this means no products are found as their count is 0
    {
      throw new Error("No Products Found");
    }
    if(names.length !== productDescription.length || names.length !== prices.length  || names.length !== addToCartBtn)          //comparing the count of the product names with the product decription count , price count and add to cart button
    {
      throw new Error ("Mismatch between the product Details")
    }
  }
      async addFirstProductToTheCart()  // to add the first product in the cart.
      {
        await this.page.locator(productPageLocators.addToCartButtons).first().click();
      }
      async addAllProductsToTheCart()    // to add all the products in the cart
      {
        const allButtons = this.page.locator(productPageLocators.addToCartButtons)  // storing all the buttons in allButtons var
        const count = await allButtons.count();  // storing the count of the buttons found to iterate in the for loop

        for(let i=1;i<count;i++)
        {
          await allButtons.nth(i).click();  //nth(i) refers to the i'th value of the aad to cart button
         // await this.page.waitForTimeout(40000);
        }
      }

      async specificProductToTheCart(productName:string[]) //an array of strings,at run time here we can use any number of product
      {
        const addProducts = this.page.locator(productPageLocators.productNames); // fetching the product names 
        const count = await addProducts.count(); // fetching the count of the products
        for(let i =0;i<count;i++) //loop to iterrate over the products
        {
          const name = await addProducts.nth(i).textContent();   // to get the text/name of product title
          if(name && productName.includes(name.trim()))
          {
            await this.page.locator(productPageLocators.addToCartButtons).nth(i).click();
            await this.page.waitForTimeout(30000);
          }
        }
      }

}