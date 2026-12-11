const base = require('@playwright/test');
const { expect } = base;

const LOGIN_URL = 'https://eventhub.rahulshettyacademy.com/login';
const API_BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';

const credentials = {
  email: 'praveen@kumar.com',
  password: 'Learn@2026'
};

exports.test = base.test.extend({

  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(LOGIN_URL);
    await page.locator('#email').fill(credentials.email);
    await page.locator('#password').fill(credentials.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByText('Featured Events')).toBeVisible();

    await use(page);
    await context.close();
  },

  createEvent: async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext({ baseURL: API_BASE_URL });

    try {
    const loginRes = await apiContext.post('/api/auth/login', { data: credentials });
    const loginText = await loginRes.text();
    expect(loginRes.ok(), `Event API login failed (${loginRes.status()}): ${loginText}`).toBeTruthy();
    const loginBody = JSON.parse(loginText);
    const token = loginBody.token;
    expect(token, 'Event API login response did not contain a token').toBeTruthy();

    const eventPayload = {
      title: `Automation Test Event ${Date.now()}`,
      description: 'Created by an automated Playwright fixture for testing.',
      category: 'Conference',
      venue: 'Bangalore International Centre',
      city: 'Bangalore',
      eventDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      price: 1500,
      totalSeats: 500,
      imageUrl: 'https://example.com/images/automation-event.jpg',
    };

    const createRes = await apiContext.post('/api/events', {
      data: eventPayload,
      headers: { Authorization: `Bearer ${token}` },
    });
    const createText = await createRes.text();
    expect(createRes.ok(), `Event creation failed (${createRes.status()}): ${createText}`).toBeTruthy();
    const body = JSON.parse(createText);
    const event = body.data;
    expect(event?.id, `Event API response did not contain an event: ${createText}`).toBeTruthy();

    await use(event);

    // teardown — clean up the event after the test finishes
    const deleteRes = await apiContext.delete(`/api/events/${event.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const deleteText = await deleteRes.text();
    expect(deleteRes.ok(), `Event cleanup failed (${deleteRes.status()}): ${deleteText}`).toBeTruthy();
    } finally {
      await apiContext.dispose();
    }
  },
});

exports.expect = expect;