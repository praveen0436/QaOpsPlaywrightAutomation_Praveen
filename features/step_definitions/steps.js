const { Given, When, Then } = require('@cucumber/cucumber')
const {POManager} = require('../../pageobjects/POManager');
const { expect} = require('@playwright/test');
const playwright = require('@playwright/test');


Given('a login to ecommerce application with {string} and {string}',{timeout:100*1000}, 
    async function (username, password) {
  // Write code here that turns the phrase above into concrete actions  
    //js file- Login js, DashboardPage
     const products = this.page.locator(".card-body");
     const loginPage = this.poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(username, password);
});

When('you add {string} to cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
   this.dashboardPage = this.poManager.getDashboardPage();
     await this.dashboardPage.searchProductAddCart(productName);
     await this.dashboardPage.navigateToCart();
});

Then('verify cart page should display {string} successfully', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When('you enter valid details and Place the order', async function () {
  // Write code here that turns the phrase above into concrete actions
  const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId)
});

Then('verify placed order is present in order history page', async function () {
  // Write code here that turns the phrase above into concrete actions
      await this.dashboardPage.navigateToOrders();
    ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});


//errorValidations.feature step implementation
Given('a login to Ecommerce2 application with {string} and {string}', {timeout: 100*1000},
   async function (username, password){
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = await this.page.locator("#username");
  const signIn = await this.page.locator("#signInBtn");
  console.log(await this.page.title());
  await userName.type(username);
  await this.page.locator("[type='password']").type(password);
  await signIn.click();

});

When('verify error message is displayed', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});