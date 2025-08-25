import { test, expect } from '@playwright/test';

test.describe('User Profile End-to-End Tests', () => {
  test('should create a user profile with skill assessment', async ({ page }) => {
    await page.goto('/profile/create');
    await page.fill('#name', 'Test User');
    await page.fill('#skill_level', 'Intermediate');
    await page.fill('#location', 'New York');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/profile/overview');
  });

  test('should update profile privacy settings', async ({ page }) => {
    await page.goto('/profile/settings');
    await page.check('#profile_visibility');
    await page.click('button[type=submit]');
    await expect(page.locator('.notification')).toHaveText('Settings updated successfully');
  });

  test('should match with compatible players', async ({ page }) => {
    await page.goto('/matchmaking');
    await page.selectOption('#skill_level', 'Intermediate');
    await page.click('button[type=submit]');
    await expect(page.locator('.match-result')).toBeVisible();
  });
});