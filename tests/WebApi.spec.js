const {test, expect, request} = require('@playwright/test');
const loginPayload = {userEmail:"praveen.kumar2@example.com",userPassword:"Password@123"};
const orderPayload = {orders:[{country:"Cuba",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};
let sessionToken;
let orderId;

test.beforeAll( async ()=>{
    //Login API
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data: loginPayload
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    sessionToken = loginResponseJson.token;
    console.log(sessionToken);

    //Order Creation API
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data: orderPayload,
        headers: {
                    'Authorization': sessionToken,
                    'Content-Type': 'application/json'
                }
    })
    const orderResponseJson = await orderResponse.json();
    orderId = orderResponseJson.orders[0];
    console.log(orderResponseJson);
});
 

test('Place the Order', async ({ page }) => {

   await page.addInitScript(value => {
      window.localStorage.setItem('token', value);
   }, sessionToken);

   
   await page.goto("https://rahulshettyacademy.com/client");
   const email = "praveen.kumar2@example.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");

   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});

