import { test, expect } from '@playwright/test';
import { fa, faker } from '@faker-js/faker';

test('Forms', async ({ page }) => {
  await page.goto('https://qaplayground.com/practice/forms');
  await page.waitForLoadState('networkidle');

  // Expect a title "to contain" a substring.
  await page.locator('#firstName').fill(faker.person.firstName());
  await page.locator('#lastName').fill(faker.person.lastName());
  await page.locator('#email').fill(faker.internet.email());
  await page.locator('#phone').fill(faker.string.numeric('##########'));

  await page.locator('#dob').fill(faker.date.birthdate().toISOString().split('T')[0]);
  await page.locator('#gender-female').check();

await page.locator('#country').click(); // open dropdown
await page.locator('[role="option"]:has-text("UK")').click(); // choose UK

await page.locator('#city').fill(faker.location.city());
await page.locator('#bio').fill(faker.lorem.paragraph());

await page.locator('#interest-playwright').check();

const password = await page.locator('#password');
await password.fill(await faker.internet.password());
await page.locator('#confirmPassword').fill(await password.inputValue());
//await page.pause(); // Pause to see the filled form before submission

await page.locator('#terms').check();
await page.locator('#submitFormBtn').click();

});


