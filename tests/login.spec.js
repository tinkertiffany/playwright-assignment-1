const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const data = require('../utils/testData');

test('Verify Valid Login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.validPassword);

    await expect(page).toHaveURL(/inventory/);

});

test('Verify Invalid Password', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.invalidPassword);

    await expect(page.locator("[data-test='error']")).toContainText("Username and password do not match");

});

test('Verify Locked User', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openWebsite();

    await login.login(data.lockedUser, data.validPassword);

    await expect(page.locator("[data-test='error']")).toContainText("Sorry, this user has been locked out");

});