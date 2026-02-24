import { test, expect } from '@playwright/test';

test('Dashboard visible', async ({ page }) => {
  await page.goto('http://localhost');
  await expect(page.getByRole('heading', { name: /Panel startowy|Dashboard/i })).toBeVisible();
});

test('Create a new manager', async ({ page }) => {
  await page.goto('http://localhost');
  
  await expect(page.getByRole('heading', { name: /Panel startowy|Dashboard/i })).toBeVisible();
  await page.getByRole('main').getByRole('link', { name: /Menedżerowie|Managers/ }).click();
  await page.getByRole('row', { name: /Nazwisko i imiona Email|Full name E-mail Active/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: /Nazwisko *|Last name */ }).fill('test');
  await page.getByRole('textbox', { name: /Imię *|First name */ }).fill('testowy');
  await page.getByRole('textbox', { name: /E-mail *|E-mail */ }).fill(`user${Date.now()}@example.com`);
  await page.getByRole('button', { name: /Utwórz|Create/ }).click();
  await page.getByRole('button', { name: /Skopiuj login i hasło|Copy login and password/ }).click();

  await expect(page.getByRole('heading', { name: /Użytkownik|User/ })).toBeVisible();
});

test('Create a new manager with email already in use', async ({ page }) => {
  await page.goto('http://localhost');
  
  await page.getByRole('navigation').getByRole('link', { name: /Menedżerowie|Managers/ });
  await page.getByRole('main').getByRole('link', { name: /Menedżerowie|Managers/ }).click();
  await page.getByRole('row', { name: /Nazwisko i imiona Email|Full name E-mail Active/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: /Nazwisko *|Last name */ }).fill('test');
  await page.getByRole('textbox', { name: /Imię *|First name */ }).fill('testowy');
  await page.getByRole('textbox', { name: /E-mail *|E-mail */ }).fill(`test@test.pl`);
  await page.getByRole('button', { name: /Utwórz|Create/ }).click();
  
await expect(page.locator('li').filter({ hasText: /Taki użytkownik już istnieje|User already exists/ })).toBeVisible();
});

test('Update manager details', async ({ page }) => {
  await page.goto('http://localhost/managers');

  await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
  await page.getByRole('textbox', { name: /Nazwisko *|Last name */ }).click();
  await page.getByRole('textbox', { name: /Nazwisko *|Last name */ }).fill(`Lorem ${Date.now()}`);
  await page.getByRole('textbox', { name: /Imię *|First name */ }).click();
  await page.getByRole('textbox', { name: /Imię *|First name */ }).fill(`Lorem ${Date.now()}`);
  await page.getByRole('button', { name: /Zapisz|Save/ }).click();
});

