import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('TC-001: Login with valid credentials',
        async ({ page }) => {

        await page.locator('#user-name')
            .fill('standard_user');

        await page.locator('#password')
            .fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page)
            .toHaveURL(/inventory\.html/);

        await expect(page.locator('.title'))
            .toHaveText('Products');
    });

    test('TC-002: Login with invalid credentials',
        async ({ page }) => {

        await page.locator('#user-name')
            .fill('invalid_user');

        await page.locator('#password')
            .fill('invalid_password');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText(
                'Username and password do not match'
            );
    });

    test('TC-003: Login with locked-out user',
        async ({ page }) => {

        await page.locator('#user-name')
            .fill('locked_out_user');

        await page.locator('#password')
            .fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText(
                'Sorry, this user has been locked out'
            );
    });

    test('TC-004: Login without credentials',
        async ({ page }) => {

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Username is required');
    });

    test('TC-005: Login without password',
        async ({ page }) => {

        await page.locator('#user-name')
            .fill('standard_user');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Password is required');
    });

    test('TC-006: Login without username',
        async ({ page }) => {

        await page.locator('#password')
            .fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Username is required');
    });
});
