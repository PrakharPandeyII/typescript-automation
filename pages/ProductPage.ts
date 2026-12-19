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

        for(let i=0;i<count;i++)
        {
          await allButtons.nth(i).click();  //nth(i) refers to the i'th value of the aad to cart button
         // await this.page.waitForTimeout(40000);
        }
      }

      async addSpecificProductToTheCart(productName:string[]) //an array of strings,at run time here we can use any number of product
      {
        const addProducts = this.page.locator(productPageLocators.productNames); // fetching the product names 
        const count = await addProducts.count(); // fetching the count of the products
        for(let i =0;i<count;i++) //loop to iterrate over the products
        {
          const name = await addProducts.nth(i).textContent();   // to get the text/name of product title
          if(name && productName.includes(name.trim()))
          {
            await this.page.locator(productPageLocators.addToCartButtons).nth(i).click();
          }
        }
      }

        async filterByNameAtoZ()
        {
          await this.page.selectOption(productPageLocators.filterDropdown, "az"); //selectoptoin is used to select value from the dropdown using locator and value. 
        }

        async filterByNameZtoA()
        {
          await this.page.selectOption(productPageLocators.filterDropdown, "za");
          await this.page.waitForTimeout(3000);
        }

        async filterByPriceLowtoHigh()
        {
          await this.page.selectOption(productPageLocators.filterDropdown,"lohi");
          await this.page.waitForTimeout(3000);
        }

        async filterByPriceHightoLow()
        {
          await this.page.selectOption(productPageLocators.filterDropdown,"hilo");
          await this.page.waitForTimeout(3000);
        }

        //method to collect the product names
        async getProductNames()
        {
          return await this.page.locator(productPageLocators.productNames).allTextContents(); //return is used here to get the product names and send it to the spec file for validation.
        }

        async getProductPrices()
        {
          const prices=await this.page.locator(productPageLocators.productPrices).allTextContents();
          return prices.map(price => parseFloat(price.replace('$',''))) //remove the dollar Symbol with an empty string,so that we can get the number for sorting.
        }

        async clickOnCartLink()
        {
          await this.page.locator(productPageLocators.cartLink).click();
        }

        async getFirstProductDetails()
        { //extraction and storing the first product details and returning it to the spec file.
          const name = await this.page.locator(productPageLocators.productNames).first().textContent();
          const description = await this.page.locator(productPageLocators.productDescriptions).first().textContent();
          const price = await this.page.locator(productPageLocators.productPrices).first().textContent();

          return {// an object is created to return the data
            name : name?.trim(), ///returning the value in key value pair.
            description : description?.trim(),
            price : price?.trim()
          };
        }

        async getAllProductDetails()
        {
          const allNames = await this.page.locator(productPageLocators.productNames).allTextContents();
          const allDescription = await this.page.locator(productPageLocators.productDescriptions).allTextContents();
          const allPrice = await this.page.locator(productPageLocators.productPrices).allTextContents();

          //here we have to create an array of objects [{name,description,price},{},{}]
          const allProducts = allNames.map((_,i)=> //i is the index,_ is javaScript convention where I don't want to use any var
        ({ 
          name : allNames[i].trim(),
          description : allDescription[i].trim(),
          price : allPrice[i].trim()
        }))
        return allProducts;
      }

        async getSpecificProductDetails(productName : string[])
        {
          const allNames = await this.page.locator(productPageLocators.productNames).allTextContents();
          const allDescription = await this.page.locator(productPageLocators.productDescriptions).allTextContents();
          const allPrice = await this.page.locator(productPageLocators.productPrices).allTextContents();

          //here we have to create an array of objects [{name,description,price},{},{}]
          const allProducts = allNames.map((_,i)=> //i is the index,_ is javaScript convention where I don't want to use any var
        ({ 
          name : allNames[i].trim(),
          description : allDescription[i].trim(),
          price : allPrice[i].trim()
        }))
        return allProducts.filter(p => productName.includes(p.name))//return only that particular product is present
        }
}