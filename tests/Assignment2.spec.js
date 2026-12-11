const {test, expect} = require('@playwright/test');

const baseURL = "https://eventhub.rahulshettyacademy.com";
const userName = "praveen@kumar.com";
const password = "Learn@2026";

async function login(page) {
    await page.goto(baseURL);
    await page.getByPlaceholder("you@email.com").fill(userName);
    await page.getByLabel("Password").fill(password);
    await page.locator("#login-btn").click();
    await expect(page.getByRole('link', { name: "Browse Events →" })).toBeVisible();
}

test('Single ticket booking', async ({ page }) => {
    await login(page);

    await page.goto(`${baseURL}/events`);
    await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();
    await page.getByLabel('Full Name').fill('Praveen Kumar Test');
    await page.locator('#customer-email').fill(userName);
    await page.getByPlaceholder('+91 98765 43210').fill('1122311345');
    await page.locator('.confirm-booking-btn').click();

    await page.getByRole('link', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL(`${baseURL}/bookings`);
    await page.getByRole('link', { name: 'View Details' }).first().click();
    await expect(page.getByText('Booking Information')).toBeVisible();

    const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
    const eventTitle = await page.locator('h1').innerText();
    expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

    await page.locator('#check-refund-btn').click();
    await expect(page.locator('#refund-spinner')).toBeVisible();
    await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });

    const result = page.locator('#refund-result');
    await expect(result).toBeVisible();
    await expect(result).toContainText('Eligible for refund');
    await expect(result).toContainText('Single-ticket bookings qualify for a full refund');
});

test('Multiple ticket booking - 3 or more tickets', async ({ page }) => {
    await login(page);

    await page.goto(`${baseURL}/events`);
    await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();

    await page.locator('button:has-text("+")').click();
    await page.locator('button:has-text("+")').click();

    await page.getByLabel('Full Name').fill('Kiran Kumar Test');
    await page.locator('#customer-email').fill(userName);
    await page.getByPlaceholder('+91 98765 43210').fill('1122311345');
    await page.locator('.confirm-booking-btn').click();

    await page.getByRole('link', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL(`${baseURL}/bookings`);
    await page.getByRole('link', { name: 'View Details' }).first().click();
    await expect(page.getByText('Booking Information')).toBeVisible();

    const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
    const eventTitle = await page.locator('h1').innerText();
    expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

    await page.locator('#check-refund-btn').click();
    await expect(page.locator('#refund-spinner')).toBeVisible();
    await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });

    const result = page.locator('#refund-result');
    await expect(result).toBeVisible();
    await expect(result).toContainText('Not eligible for refund');
    await expect(result).toContainText('Group bookings (3 tickets) are non-refundable');
});
