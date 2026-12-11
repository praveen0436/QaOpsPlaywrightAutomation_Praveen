const {test, expect} = require('@playwright/test');

test('Browser Context Plawright Test', async ({ browser }) => 
{

    const context = await browser.newContext();
    const page = await context.newPage();
    //await page.route('**/*.css', route => route.abort());

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshetty");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
});

test('Page Playwright Test', async ({ page }) => {
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});

test('Registration page Test', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/auth/login");
    await page.locator(".text-reset").click();
    await page.locator("#firstName").fill("Praveen");
    await page.locator("#lastName").fill("Kumar");
    await page.locator("#userEmail").fill("praveen.kumar4@example.com");
    await page.locator("#userMobile").fill("1122334455");
    await page.locator("#userPassword").fill("Password@123");
    await page.locator("#confirmPassword").fill("Password@123");
    await page.locator("[type='checkbox']").click();
    await page.locator("[type='submit']").click();

    await page.locator(".btn-primary").click();

    await page.locator("#userEmail").fill("praveen.kumar4@example.com");
    await page.locator("[type='password']").fill("Password@123");
    await page.locator("#login").click();

    //console.log(await page.locator(".card-body b").nth(0).textContent());
    //console.log(await page.locator(".card-body b").first().textContent());

    await page.waitForLoadState('networkidle');
  //  page.route('**/*.{jpeg/jpg/png}', route => route.abort());
  page.on('request', request=>console.log(request.url()));
  page.on('response', response=>console.log(response.url(), response.status()));


    console.log(await page.locator(".card-body b").allTextContents());



});