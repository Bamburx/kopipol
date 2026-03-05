import 'dotenv/config';
import { test as setup, expect } from '@playwright/test';

setup('Login as Manager', async ({ page }) => {
  await page.goto(process.env.BASE_URL!);
  
  await page.locator('input[name="userEmail"]').fill(process.env.MANAGER_EMAIL!);
  await page.locator('input[name="userPassword"]').fill(process.env.MANAGER_PASSWORD!);
  await page.locator('button[type="submit"]').click();
 
  await expect(page.locator('main a[href="/managers"]')).toBeVisible();
  
  await page.context().storageState({ path: 'tests/.auth/manager.json' });
  
  console.log('✅ Sesja zapisana w tests/.auth/manager.json');
});
