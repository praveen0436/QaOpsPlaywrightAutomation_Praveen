# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasictest.spec.js >> Registration page Test
- Location: tests\UIBasictest.spec.js:24:6

# Error details

```
Test timeout of 40000ms exceeded.
```

```
Error: locator.click: Test timeout of 40000ms exceeded.
Call log:
  - waiting for locator('.btn-primary')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic: Ecom
      - generic [ref=e9]:
        - link " dummywebsite@rahulshettyacademy.com" [ref=e11] [cursor=pointer]:
          - /url: emailto:dummywebsite@rahulshettyacademy.com
          - generic [ref=e12]: 
          - text: dummywebsite@rahulshettyacademy.com
        - generic [ref=e13]:
          - link "" [ref=e14] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e16] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e18] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e22]:
    - generic [ref=e23]:
      - heading "We Make Your Shopping Simple" [level=3]
      - heading [level=1] [ref=e24]:
        - text: Practice Website for
        - emphasis [ref=e25]: Rahul Shetty Academy
        - text: Students
      - link "Register" [ref=e26] [cursor=pointer]:
        - /url: "#/auth/register"
    - generic [ref=e29]:
      - heading "Register" [level=1] [ref=e30]
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e34]:
            - generic [ref=e35]: First Name
            - textbox "First Name" [ref=e36]: Praveen
          - generic [ref=e38]:
            - generic [ref=e39]: Last Name
            - textbox "Last Name" [ref=e40]: Kumar
        - generic [ref=e41]:
          - generic [ref=e42]:
            - generic [ref=e43]: Email
            - textbox "email@example.com" [ref=e44]: praveen.kumar4@example.com
          - generic [ref=e45]:
            - generic [ref=e46]: Phone Number
            - textbox "enter your number" [ref=e47]: "1122334455"
        - generic [ref=e48]:
          - generic [ref=e49]:
            - generic [ref=e50]: Occupation
            - combobox [ref=e51]:
              - option "Choose your occupation" [disabled] [selected]
              - option "Doctor"
              - option "Student"
              - option "Engineer"
              - option "Scientist"
          - generic [ref=e52]:
            - generic [ref=e53]: Gender
            - generic [ref=e54]:
              - radio "Male" [ref=e55]
              - text: Male
            - generic [ref=e56]:
              - radio "Female" [ref=e57]
              - text: Female
        - generic [ref=e58]:
          - generic [ref=e59]:
            - generic [ref=e60]: Password
            - textbox "Passsword" [ref=e61]: Password@123
          - generic [ref=e62]:
            - generic [ref=e63]: Confirm Password
            - textbox "Confirm Password" [ref=e64]:
              - /placeholder: Confirm Passsword
              - text: Password@123
        - generic [ref=e65]:
          - checkbox [checked] [ref=e67]
          - generic [ref=e68]: I am 18 year or Older
        - button "Register" [active] [ref=e69] [cursor=pointer]
      - paragraph [ref=e70] [cursor=pointer]: Already have an account? Login here
  - generic [ref=e71]:
    - heading "Why People Choose Us?" [level=1] [ref=e74]
    - generic [ref=e75]:
      - generic [ref=e76]:
        - generic [ref=e77]: 
        - generic [ref=e79]:
          - heading "3546540" [level=1]
          - paragraph [ref=e80]: Successfull Orders
      - generic [ref=e81]:
        - generic [ref=e82]: 
        - generic [ref=e84]:
          - heading "37653" [level=1]
          - paragraph [ref=e85]: Customers
      - generic [ref=e86]:
        - generic [ref=e87]: 
        - generic [ref=e89]:
          - heading "3243" [level=1]
          - paragraph [ref=e90]: Sellers
    - generic [ref=e91]:
      - generic [ref=e92]:
        - generic [ref=e93]: 
        - generic [ref=e95]:
          - heading "4500+" [level=1]
          - paragraph [ref=e96]: Daily Orders
      - generic [ref=e97]:
        - generic [ref=e98]: 
        - generic [ref=e100]:
          - heading "500+" [level=1]
          - paragraph [ref=e101]: Daily New Customer Joining
```

# Test source

```ts
  1  | const {test, expect} = require('@playwright/test');
  2  | 
  3  | test('Browser Context Plawright Test', async ({ browser }) => 
  4  | {
  5  | 
  6  |     const context = await browser.newContext();
  7  |     const page = await context.newPage();
  8  |     //await page.route('**/*.css', route => route.abort());
  9  | 
  10 |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  11 |     await page.locator("#username").fill("rahulshetty");
  12 |     await page.locator("[type='password']").fill("Learning@830$3mK2");
  13 |     await page.locator("#signInBtn").click();
  14 |     console.log(await page.locator("[style*='block']").textContent());
  15 |     await expect(page.locator("[style*='block']")).toContainText("Incorrect");
  16 | });
  17 | 
  18 | test('Page Playwright Test', async ({ page }) => {
  19 |     await page.goto("https://www.google.com");
  20 |     console.log(await page.title());
  21 |     await expect(page).toHaveTitle("Google");
  22 | });
  23 | 
  24 | test.only('Registration page Test', async ({ page }) => {
  25 |     await page.goto("https://rahulshettyacademy.com/client/auth/login");
  26 |     await page.locator(".text-reset").click();
  27 |     await page.locator("#firstName").fill("Praveen");
  28 |     await page.locator("#lastName").fill("Kumar");
  29 |     await page.locator("#userEmail").fill("praveen.kumar4@example.com");
  30 |     await page.locator("#userMobile").fill("1122334455");
  31 |     await page.locator("#userPassword").fill("Password@123");
  32 |     await page.locator("#confirmPassword").fill("Password@123");
  33 |     await page.locator("[type='checkbox']").click();
  34 |     await page.locator("[type='submit']").click();
  35 | 
> 36 |     await page.locator(".btn-primary").click();
     |                                        ^ Error: locator.click: Test timeout of 40000ms exceeded.
  37 | 
  38 |     await page.locator("#userEmail").fill("praveen.kumar4@example.com");
  39 |     await page.locator("[type='password']").fill("Password@123");
  40 |     await page.locator("#login").click();
  41 | 
  42 |     //console.log(await page.locator(".card-body b").nth(0).textContent());
  43 |     //console.log(await page.locator(".card-body b").first().textContent());
  44 | 
  45 |     await page.waitForLoadState('networkidle');
  46 |   //  page.route('**/*.{jpeg/jpg/png}', route => route.abort());
  47 |   page.on('request', request=>console.log(request.url()));
  48 |   page.on('response', response=>console.log(response.url(), response.status()));
  49 | 
  50 | 
  51 |     console.log(await page.locator(".card-body b").allTextContents());
  52 | 
  53 | 
  54 | 
  55 | });
```