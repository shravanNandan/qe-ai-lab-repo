import { test, expect } from '@playwright/test';
import tc from './test-data/TC-002.json';

test('TC-002 - Confirm booking for seeded Bengaluru property room', async ({ page }) => {
  await page.goto(tc.path);

  await page.getByTestId(`select-room-${tc.data.roomId}`).click();
  await page.getByTestId('guest-name-input').fill(tc.data.guest.name);
  await page.getByTestId('guest-email-input').fill(tc.data.guest.email);
  await page.getByTestId('guest-phone-input').fill(tc.data.guest.phone);
  await page.getByTestId('confirm-booking-submit').click();

  await expect(page.getByTestId('reservation-number')).toHaveText(
    new RegExp(tc.expected.reservationNumberPattern)
  );
  await expect(page.getByTestId('confirmation-property-name')).toHaveText(
    tc.expected.propertyName
  );
  await expect(page.getByTestId('confirmation-dates')).toHaveText(tc.expected.stayDates);
});
