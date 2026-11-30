import { LoginLocators } from "../locators/LoginLocators";
import {Page} from '@playwright/test';

export class LoginPage
{
  constructor(private page : Page)     // to initialise the page object , it opens the page once and all the methods inside       
                                       //thelogin page can access the login page
  {                                 

  }
  async login( username : string, password: string)
  {
    await this.page.fill(LoginLocators.userNameInput,username);   // this refers to the current instance of the class,as page is 
    await this.page.fill(LoginLocators.passwordInput,password);   // passed in the constructor
    await this.page.click(LoginLocators.loginButton);
  }
       
}