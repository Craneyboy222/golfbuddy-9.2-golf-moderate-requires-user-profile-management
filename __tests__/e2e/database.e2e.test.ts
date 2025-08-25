import { test, expect } from '@playwright/test';

test.describe('End-to-End Database Tests', () => {
  test('User registration and profile update', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#name', 'Alice Doe');
    await page.fill('#email', 'alice@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('#register');

    await page.goto('/profile');
    const name = await page.textContent('#name');
    expect(name).toBe('Alice Doe');
  });

  // Additional end-to-end tests for matchmaking, events, forums
});