import { test, expect } from '@playwright/test';
import tc from './test-data/TC-001.json';

test('TC-001 - Search for Bengaluru hotels returns seeded property', async ({ page }) => {
  await page.goto(tc.path);

  await page.getByTestId('destination-input').fill(tc.data.destination);
  await page.getByTestId('check-in-input').fill(tc.data.checkIn);
  await page.getByTestId('check-out-input').fill(tc.data.checkOut);
  await page.getByTestId('rooms-input').fill(tc.data.rooms);
  await page.getByTestId('adults-input').fill(tc.data.adults);
  await page.getByRole('button', { name: tc.data.searchButtonName }).click();

  const card = page.getByTestId('property-card').first();
  await expect(card.getByTestId('property-name')).toHaveText(tc.expected.propertyName);
  await expect(card.getByTestId('view-rooms-link')).toBeVisible({
    visible: tc.expected.roomAvailable,
  });
  await expect(card.getByTestId('nightly-rate')).toBeVisible({
    visible: tc.expected.nightlyRateVisible,
  });
});
