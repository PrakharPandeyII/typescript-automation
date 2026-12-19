import {Page} from "@playwright/test";
import { cartPageLocators } from "../locators/cartPageLocators";


export class CartPage
{
  constructor(private page : Page){} // we will initilize page because we dont want to initilize page in every method we are using cartpage

  async clickOnContinueShopping()
  {
    await this.page.locator(cartPageLocators.continueShoppingButton).click();
  }

  async getCartPageElements()
  {
    return{
      cartTitle : this.page.locator(cartPageLocators.cartTitle),
      shopingCart : this.page.locator(cartPageLocators.continueShoppingButton),
      checkOut : this.page.locator(cartPageLocators.checkoutButton)
    }
  }

  async getCartProducts()
  {
    const allNames = await this.page.locator(cartPageLocators.productNames).allTextContents();
          const allDescription = await this.page.locator(cartPageLocators.productDescriptions).allTextContents();
          const allPrices = await this.page.locator(cartPageLocators.productPrices).allTextContents();

          //here we have to create an array of objects [{name,description,price},{},{}]
          const allCartProducts = allNames.map((_,i)=> //i is the index,_ is javaScript convention where I don't want to use any var
        ({ 
          name : allNames[i].trim(),
          description : allDescription[i].trim(),
          price : allPrices[i].trim()
        }))
        return allCartProducts;
  }


  async removeFirstProduct()
  {
    await this.page.locator(cartPageLocators.removeButton).first().click();
  }


  async clickCheckout()
  {
    await this.page.locator(cartPageLocators.checkoutButton).click();
  }


}
