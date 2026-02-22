import { test, expect } from '@playwright/test';

test('Dashboard visible', async ({ page }) => {
  await page.goto('http://localhost');
  await expect(page.getByRole('heading', { name: /Panel startowy|Dashboard/i })).toBeVisible();
});

test('Add new manager', async ({ page }) => {
  await page.goto('http://localhost');
  
  await expect(page.getByRole('heading', { name: /Panel startowy|Dashboard/i })).toBeVisible();
  await page.getByRole('main').getByRole('link', { name: 'Menedżerowie' }).click();
  await page.getByRole('row', { name: 'Nazwisko i imiona Email' }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Nazwisko *' }).fill('test');
  await page.getByRole('textbox', { name: 'Imię *' }).fill('testowy');
  await page.getByRole('textbox', { name: 'E-mail *' }).fill(`user${Date.now()}@example.com`);
  await page.getByRole('button', { name: 'Utwórz' }).click();
  await page.getByRole('button', { name: 'Skopiuj login i hasło' }).click();

  await expect(page.getByRole('heading', { name: /Użytkownik/ })).toBeVisible();
});

test('Add a new manager with email already in use', async ({ page }) => {
  await page.goto('http://localhost');
  
  await page.getByRole('navigation').getByRole('link', { name: 'Menedżerowie' });
  await page.getByRole('main').getByRole('link', { name: 'Menedżerowie' }).click();
  await page.getByRole('row', { name: 'Nazwisko i imiona Email' }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Nazwisko *' }).fill('test');
  await page.getByRole('textbox', { name: 'Imię *' }).fill('testowy');
  await page.getByRole('textbox', { name: 'E-mail *' }).fill(`test@test.pl`);
  await page.getByRole('button', { name: 'Utwórz' }).click();
  
await expect(page.locator('li').filter({ hasText: 'Taki użytkownik już istnieje' })).toBeVisible();
});

