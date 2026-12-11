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

test('Create Event', async ({ page }) => {
    await login(page);

    await page.goto(`${baseURL}/admin/events`);
    const eventTitle = `Test Event ${Date.now()}`;
    await page.locator("#event-title-input").fill(eventTitle);
    await page.locator("#admin-event-form textarea").fill("This is a test event created by Playwright.");
    await page.getByLabel("City").fill("Bangalore");
    await page.getByLabel("Venue").fill("Chowmahalla Palace");
    await page.getByLabel('Event Date & Time').fill('2026-12-31T10:00');
    await page.getByLabel("Price ($)").fill("100");
    await page.getByLabel("Total Seats").fill("50");
    await page.locator("#add-event-btn").click();
    await expect(page.getByText('Event created!')).toBeVisible();

    await page.goto(`${baseURL}/events`);
    const eventCards = page.getByTestId('event-card');
    await expect(eventCards.last()).toBeVisible();
    const expectingCard = eventCards.filter({ hasText: eventTitle }).first();
    await expect(expectingCard).toBeVisible({ timeout: 5000 });
    const seatsBeforeBooking = parseInt(await expectingCard.getByText('seat').first().innerText());
    console.log(`Seats count before booking: ${seatsBeforeBooking}`);

    await expectingCard.getByTestId('book-now-btn').click();

    await page.getByLabel('Full Name').fill('Praveen Kumar');
    await page.locator('#customer-email').fill('praveen.test@example.com');
    await page.getByPlaceholder('+91 98765 43210').fill('1122334455');
    await page.locator('.confirm-booking-btn').click();
    await expect(page.locator('.booking-ref').first()).toBeVisible();
    const bookingRef = (await page.locator('.booking-ref').first().innerText()).trim();

    await page.getByRole('link', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL(`${baseURL}/bookings`);
    const bookingCards = page.locator('#booking-card');
    await expect(bookingCards.first()).toBeVisible();
    const matchingCard = bookingCards.filter({ has: page.locator('.booking-ref', { hasText: bookingRef }) });
    await expect(matchingCard).toBeVisible();
    await expect(matchingCard).toContainText(eventTitle);

    await page.goto(`${baseURL}/events`);
    await expect(eventCards.first()).toBeVisible();

    const updatedCard = eventCards.filter({ hasText: eventTitle }).first();
    await expect(updatedCard).toBeVisible();

    const seatCountAfterBooking = parseInt(await updatedCard.getByText('seat').first().innerText());
    console.log(`Seats count after booking: ${seatCountAfterBooking}`);

    expect((seatCountAfterBooking)===(seatsBeforeBooking - 1)).toBeTruthy();
});
