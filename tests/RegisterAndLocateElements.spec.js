const {test, expect} = require('@playwright/test');

test('Register and login and locate elements', async ({ browser }) => 
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("#userEmail").fill("praveen.kumar2@example.com");
    await page.locator("[type='password']").fill("Password@123");
    await page.locator("#login").click();

    //console.log(await page.locator(".card-body b").nth(0).textContent());
    //console.log(await page.locator(".card-body b").first().textContent());

   // await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").last().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
});

test('Radio button functionality', async ({ browser }) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    console.log(await dropdown.inputValue());
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    //await expect(page.locator("#terms")).not.toBeChecked();
    //await page.pause();
    const documentLink = page.locator("a[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
    const jobLink = page.locator("[href*='job-ready']");
    await expect(jobLink).toHaveAttribute("class", "blinkingText");
    await jobLink.click();
    page.pause();
    
});
