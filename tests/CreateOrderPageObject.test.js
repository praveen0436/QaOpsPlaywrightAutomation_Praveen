const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');

test('@regression @Web Client App login', async ({ page }) => {
   const poManager = new POManager(page);
   const email = "praveen.kumar2@example.com";
   const password = "Password@123";
   const productName = 'ZARA COAT 3';

   const loginPage = poManager.getLoginPage();
   await loginPage.goTo();
   await loginPage.validLogin(email, password);

   const dashboardPage = poManager.getDashboardPage();
   await dashboardPage.searchProductAddCart(productName);
   await dashboardPage.navigateToCart();

   const cartPage = poManager.getCartPage();
   await cartPage.VerifyProductIsDisplayed(productName);
   await cartPage.Checkout();

   const ordersReviewPage = poManager.getOrdersReviewPage();
   await ordersReviewPage.searchCountryAndSelect("ind", "India");
   const orderId = await ordersReviewPage.SubmitAndGetOrderId();

   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});
