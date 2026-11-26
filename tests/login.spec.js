import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import users from '../test-data/users.json';

test.describe('Login Functionality', () => {

    let loginPage;
    let inventoryPage;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.navigate();
    });

    test('TC-001: Verify successful login @smoke',
        async ({ page }) => {

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await expect(page).toHaveURL(/inventory\.html/);

        await expect(inventoryPage.pageTitle)
            .toHaveText('Products');

        await expect(inventoryPage.productItems)
            .toHaveCount(6);
    });

    test('TC-002: Verify invalid credentials',
        async () => {

        await loginPage.login(
            users.invalidUser.username,
            users.invalidUser.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(users.invalidUser.expectedError);
    });

    test('TC-003: Verify locked-out user',
        async () => {

        await loginPage.login(
            users.lockedUser.username,
            users.lockedUser.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(users.lockedUser.expectedError);
    });

    test('TC-004: Verify empty credentials',
        async () => {

        await loginPage.login(
            users.emptyCredentials.username,
            users.emptyCredentials.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(users.emptyCredentials.expectedError);
    });

    test('TC-005: Verify empty password',
        async () => {

        await loginPage.login(
            users.emptyPassword.username,
            users.emptyPassword.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(users.emptyPassword.expectedError);
    });

    test('TC-006: Verify empty username',
        async () => {

        await loginPage.login(
            users.emptyUsername.username,
            users.emptyUsername.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(users.emptyUsername.expectedError);
    });

    test('TC-007: Verify successful logout @smoke',
        async ({ page }) => {

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await inventoryPage.logout();

        await expect(page).toHaveURL(/saucedemo\.com\/$/);

        await expect(loginPage.loginButton)
            .toBeVisible();
    });
});
