import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '.auth/manager.json');

setup('Login as Manager', async ({ page }) => {

  await page.goto('http://localhost/login');

// Credentials for manager
    const uniqueEmail = `test@test.pl`;
    const managerPassword = 'Czarnypad2!';
  
  await page.locator('input[name="userEmail"]').fill(uniqueEmail);
  await page.locator('input[name="userPassword"]').fill(managerPassword);
  await page.locator('button[type="submit"]').click();
 
  await expect(page.getByRole('heading', { name: /Panel startowy|Dashboard/i })).toBeVisible();

  await page.context().storageState({ path: authFile });
  
  console.log('✅ Sesja zapisana w tests/.auth/manager.json');
});