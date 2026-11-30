import {test, expect} from '@playwright/test'    // test is used to define the test block & expect for validation and assertion
import { LoginPage } from '../pages/LoginPage';
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig';


test('Login to SauceDemo application with valid credentials', async({page})=>
{

  const loginPage = new LoginPage(page);  // Login Page has constructor which expects page

  await page.goto(BASE_URL);
  await loginPage.login(USERNAME,PASSWORD);     // login method is called using this object loginPage
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})