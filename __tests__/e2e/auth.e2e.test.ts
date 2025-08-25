import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#name', 'Test User');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword123');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/profile');
  });

  test('should login with existing user', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword123');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should not login with wrong password', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'WrongPassword');
    await page.click('button[type=submit]');
    await expect(page.locator('.error-message')).toHaveText('Invalid credentials');
  });
});