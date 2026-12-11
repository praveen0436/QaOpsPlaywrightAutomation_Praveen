const { expect } = require('@playwright/test');
const { customtest } = require('../utils/fixtures.js');

customtest("@regression Fixtures Demo", async({authenticatedPage, createOrder, testDataForOrder}) => {
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);

});