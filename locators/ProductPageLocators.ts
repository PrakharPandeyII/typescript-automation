import { Page } from '@playwright/test';

export const productPageLocators = {
  settingIcon : "#react-burger-menu-btn",
  logoutLink : "#logout_sidebar_link",
  aboutLink : "#about_sidebar_link",
  requestDemoButton :  "a[href='/request-demo']:has(span:text-is('Request A Demo'))",
  startFreeButton : "a:has-text('Start Free') >> nth=0",
  productNames : '.inventory_item_name',
  productDescriptions : '.inventory_item_desc',
  productPrices : '.inventory_item_price',
  addToCartButtons : ".btn.btn_small.btn_inventory ",
  filterDropdown : ".product_sort_container",
  filterNameAtoZ : "option[value='az']", //syntax for custom locator:- tagname, attribute and value
  filterNameZtoA : "option[value='za']",
  filterPriceLowtoHigh : "option[value='lohi']",
  filterPriceHightoLow : "option[value='hilo']",
  cartLink : ".shopping_cart_link"
}