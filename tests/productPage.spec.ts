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

//  test("Validate Logout Functionality", async ({page})=>
// {
//   await productPage.logout();
//   await expect(page.locator(LoginLocators.loginButton)).toBeVisible();
// })

// test("Validate About Page and navigate back", async ({page})=>
// {
//   await productPage.openAboutPage();
//   await expect(page.locator(productPageLocators.requestDemoButton)).toBeVisible();
//   await expect(page.locator(productPageLocators.startFreeButton)).toBeVisible();
//   await page.goBack();
//   await expect(page.locator(productPageLocators.settingIcon)).toBeVisible();
// })

  test("Validate product page",async({page})=>
  {
    await productPage.valdiateAllProductsDisplayed();                                                                          // using productPage Object name i am calling the validateAllProductsDisplayed method
    await productPage.addFirstProductToTheCart();     // to add the first element in the cart    
    await productPage.addAllProductsToTheCart();      // adds all the products to the cart.   
  })

    test("Validation of addition of different products to the cart using test data",async({page})=>
    {
      await productPage.specificProductToTheCart(productsToCart);
    })
  })                 
