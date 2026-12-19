import {test, expect } from '@playwright/test';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage';
import { LoginLocators } from '../locators/LoginLocators';
import { productPageLocators } from '../locators/ProductPageLocators';
import { productsToCart } from '../test-data/products';

test.describe("Product Page Validation",() => {

  let loginPage : LoginPage
  let productPage : ProductPage

  test.beforeEach(async ({page}) => {                // so whatever we put inside this beforeEach will be executed  
   loginPage = new LoginPage(page);                 // before each test blocks here the test blocks are login and about page
   productPage = new ProductPage(page);

   await page.goto(BASE_URL);
   await loginPage.login(USERNAME,PASSWORD);    
   await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
 })

 test("Validate Logout Functionality", async ({page})=>
{
  await productPage.logout();
  await expect(page.locator(LoginLocators.loginButton)).toBeVisible();
})

test("Validate About Page and navigate back", async ({page})=>
{
  await productPage.openAboutPage();
  await expect(page.locator(productPageLocators.requestDemoButton)).toBeVisible();
  await expect(page.locator(productPageLocators.startFreeButton)).toBeVisible();
  await page.goBack();
  await expect(page.locator(productPageLocators.settingIcon)).toBeVisible();
})

  test("Validate product page",async({page})=>
  {
    await productPage.valdiateAllProductsDisplayed();                                                                          // using productPage Object name i am calling the validateAllProductsDisplayed method
    await productPage.addFirstProductToTheCart();     // to add the first element in the cart    
    await productPage.addAllProductsToTheCart();      // adds all the products to the cart.   
  })

    test("Validation of addition of different products to the cart using test data",async({page})=>
    {
      await productPage.addSpecificProductToTheCart(productsToCart);
    })

    test("Filter by Name A to Z",async()=>
    {
      await productPage.filterByNameAtoZ();
      const names = await productPage.getProductNames();
      const sorted = [...names].sort(); //sorting is applied here, [...] is used here to create the copy of the arrar using spread operator [...]-> spread operator
      expect(names).toEqual(sorted);
    })

    test("Filter by Name Z to A",async()=>
      {
        await productPage.filterByNameZtoA();
        const names = await productPage.getProductNames();
        const sorted = [...names].sort().reverse(); // reverse() sorts the array in the descending order
        expect(names).toEqual(sorted);
      })

    test.only("Filter by Price Low to High",async()=>
      {
         await productPage.filterByPriceLowtoHigh();
         const prices = await productPage.getProductPrices();
         const sorted = [...prices].sort((a,b)=>a-b)   //a=first value b=second value , a-b sorts the number in ascending order
         expect(prices).toEqual(sorted);
      })

    test.only("Filter by Price High to Low",async()=>
      {
        await productPage.filterByPriceHightoLow();
        const prices = await productPage.getProductPrices();
        const sorted = [...prices].sort((a,b)=>b-a)   //a=first value b=second value , b-a sorts the number in descending order
        expect(prices).toEqual(sorted);
      })  
  })                 
