const { test, expect } = require('@playwright/test');

test.describe('VWO Login Negative Scenarios', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://app.vwo.com/');
  });

  const genericErrorMessage = 'Your email, password, IP address or location did not match';

  test('TC-001: Login with Empty Fields', async ({ page }) => {
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
    await expect(error).toContainText(genericErrorMessage);
  });

  test('TC-002: Invalid Email Format', async ({ page }) => {
    await page.fill('#login-username', 'invalid-email');
    await page.fill('#login-password', 'password123');
    await page.click('#js-login-btn');
    // VWO might show inline or generic error
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
  });

  test('TC-003: Valid Email, Empty Password', async ({ page }) => {
    await page.fill('#login-username', 'valid@example.com');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
    await expect(error).toContainText(genericErrorMessage);
  });

  test('TC-004: Empty Email, Valid Password Format', async ({ page }) => {
    await page.fill('#login-password', 'password123');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
    await expect(error).toContainText(genericErrorMessage);
  });

  test('TC-005: Email with Chinese Characters', async ({ page }) => {
    await page.fill('#login-username', '测试@example.com');
    await page.fill('#login-password', 'password123');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
  });

  test('TC-006: Email with Japanese Characters', async ({ page }) => {
    await page.fill('#login-username', 'テスト@example.com');
    await page.fill('#login-password', 'password123');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
  });

  test('TC-007: Extremely Long Email String', async ({ page }) => {
    const longEmail = 'a'.repeat(250) + '@example.com';
    await page.fill('#login-username', longEmail);
    await page.fill('#login-password', 'password123');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
  });

  test('TC-008: SQL Injection Attempt in Email', async ({ page }) => {
    await page.fill('#login-username', "' OR 1=1 --");
    await page.fill('#login-password', 'password123');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
    await expect(error).toContainText(genericErrorMessage);
  });

  test('TC-009: Password with Only Spaces', async ({ page }) => {
    await page.fill('#login-username', 'valid@example.com');
    await page.fill('#login-password', '    ');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
  });

  test('TC-010: Correct Email, Incorrect Password', async ({ page }) => {
    await page.fill('#login-username', 'contact+au@thetestingacademy.com');
    await page.fill('#login-password', 'wrongpassword');
    await page.click('#js-login-btn');
    const error = page.locator('#js-notification-box');
    await expect(error).toBeVisible();
    await expect(error).toContainText(genericErrorMessage);
  });

});
