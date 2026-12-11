import {test as baseTest, request, Page} from '@playwright/test';
const loginPayLoad = { userEmail: "praveen.kumar2@example.com", userPassword: "Password@123" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
const { APiUtils } = require('./APiUtils.js');

exports.customtest = baseTest.extend<{
    authenticatedPage: Page;
    createOrder: any;
    testDataForOrder: { productName: string };
}>({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill(loginPayLoad.userEmail);
        await page.locator("#userPassword").fill(loginPayLoad.userPassword);
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await use(page);

        await context.close();
    },

    createOrder: async ({}, use: (response: any) => Promise<void>) => {
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    const response = await apiUtils.createOrder(orderPayLoad);
    await use(response);

    await apiContext.dispose();
    },

    testDataForOrder:  {
        productName : "ADIDAS ORIGINAL"
    }
});