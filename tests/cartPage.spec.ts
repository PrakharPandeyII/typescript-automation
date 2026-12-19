import {test, expect } from '@playwright/test';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';
import { ProductPage } from '../pages/ProductPage';
import { LoginPage } from '../pages/LoginPage';
import { LoginLocators } from '../locators/LoginLocators';
import { productPageLocators } from '../locators/ProductPageLocators';
import { productsToCart } from '../test-data/products';
import { CartPage } from '../pages/CartPage';


test.describe("Cart Page Validation",() => {

  let loginPage : LoginPage
  let productPage : ProductPage
  let cartPage : CartPage

  test.beforeEach(async ({page}) => {                // so whatever we put inside this beforeEach will be executed  
   loginPage = new LoginPage(page);                 // before each test blocks here the test blocks are login and about page
   productPage = new ProductPage(page);
   cartPage = new CartPage(page);

   await page.goto(BASE_URL);
   await loginPage.login(USERNAME,PASSWORD);    
   await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
 })

test("Validate cart page URL and UI elements",async({page})=>
{
  await productPage.addFirstProductToTheCart();
  await productPage.clickOnCartLink();
  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
  const ui = cartPage.getCartPageElements()
  await expect((await ui).cartTitle).toBeVisible();
  await expect((await ui).shopingCart).toBeVisible();
  await expect((await ui).checkOut).toBeVisible();
  
})

test("valiate the continue shopping functionality",async({page})=>
{
  await productPage.addFirstProductToTheCart();
  await productPage.clickOnCartLink();
  await cartPage.clickOnContinueShopping();
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})

test("Validate First Product in the Cart Page",async({page})=>
{
  const firstProduct = await productPage.getFirstProductDetails();
  await productPage.addFirstProductToTheCart();
  await productPage.clickOnCartLink();
  const cartProducts =  await cartPage.getCartProducts();
  expect(cartProducts[0]).toEqual(firstProduct);
   
})

test("Validate all the products added to the cart Page", async({page})=>
{
const allProductsDetails = await productPage.getAllProductDetails();
await productPage.addAllProductsToTheCart();
await productPage.clickOnCartLink();
const cartProducts = await cartPage.getCartProducts();
expect(cartProducts).toEqual(allProductsDetails);
})

test("Validate specific product added to the cart",async({page})=>
{
const specifcProductDetailsCheck = await productPage.getSpecificProductDetails(productsToCart);
await productPage.addSpecificProductToTheCart(productsToCart);
await productPage.clickOnCartLink();
await page.waitForTimeout(3000);
const cartProducts = await cartPage.getCartProducts();
expect(cartProducts).toEqual(specifcProductDetailsCheck);
})

test.only("Validate Remove product functionality",async({page})=>
{
  await productPage.addAllProductsToTheCart();
  await productPage.clickOnCartLink();

  const initialProducts = await cartPage.getCartProducts();
  expect(initialProducts.length).toBeGreaterThan(0);
  await cartPage.removeFirstProduct();
  
  const updatedCartProducts = await cartPage.getCartProducts();
  expect(updatedCartProducts.length).toBe(initialProducts.length-1);


})

})