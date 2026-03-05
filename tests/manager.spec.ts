import { test, expect } from '@playwright/test';

test('User is logged in', async ({ page }) => {
  await page.goto(process.env.BASE_URL!);
 
  await expect(page.locator('main a[href="/managers"]')).toBeVisible();
});

test('Create a new manager', async ({ page }) => {
  // await page.goto(`http://localhost/managers`);
  // await page.locator('main a[href="/managers"]').click();
  await page.goto(`${process.env.BASE_URL}/managers`);
  await page.locator('thead').getByRole('button').click();
  await page.locator('form input[name="userLastName"]').fill('test');
  await page.locator('form input[name="userFirstName"]').fill('testowy');
  await page.locator('form input[name="userEmail"]').fill(`user${Date.now()}@example.com`); 
  await page.locator('form button[type="submit"]').click();
  await expect(page.locator('h2[id="radix-_r_v_"]')).toBeVisible();
});

test('Create a new manager with email already in use', async ({ page }) => {
  // await page.goto(process.env.BASE_URL!);
  // await page.locator('main a[href="/managers"]').click();
  await page.goto(`${process.env.BASE_URL}/managers`);
  await page.locator('thead').getByRole('button').click();
  await page.locator('form input[name="userLastName"]').fill('test');
  await page.locator('form input[name="userFirstName"]').fill('testowy');
  await page.locator('form input[name="userEmail"]').fill(`test@test.pl`); 
  await page.locator('form button[type="submit"]').click();
  
await expect(page.locator('li').filter({ hasText: /Taki użytkownik już istnieje|User already exists/ })).toBeVisible();
});

test('Update manager details', async ({ page }) => {
  // await page.goto(`${process.env.BASE_URL}/managers`, { waitUntil: 'domcontentloaded' });
  await page.goto(`${process.env.BASE_URL}/managers`);
  await page.waitForSelector('table tbody tr'); 
  const rowLocator = page.locator('table tbody tr')
  const rowCount = await rowLocator.count();
  const randomRowIndex = Math.floor(Math.random() * rowCount);
  const randomRow = rowLocator.nth(randomRowIndex);

  console.log(`wybrany wiersz: ${rowCount}, index: ${randomRowIndex}`);
  await randomRow.getByRole('button').nth(2).click();
   await page.locator('form input[name="userLastName"]').fill(`Lorem ${Date.now()}`)
  await page.locator('form input[name="userFirstName"]').fill(`Lorem ${Date.now()}`);
  await page.locator('form button[type="submit"]').click();
  await page.waitForSelector('li', { state: 'visible' });
  // await expect( page.getByRole('listitem').filter({ hasText: 'Pomyślnie zedytowano użytkownika' })).toBeVisible();
});
