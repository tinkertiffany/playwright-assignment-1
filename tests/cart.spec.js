const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const ProductPage = require('../pages/ProductPage');

const data = require('../utils/testData');

test('Add Single Product', async ({ page }) => {

    const login = new LoginPage(page);

    const product = new ProductPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.validPassword);

    await product.addBackpack();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

});

test('Add Multiple Products', async ({ page }) => {

    const login = new LoginPage(page);

    const product = new ProductPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.validPassword);

    await product.addBackpack();

    await product.addBikeLight();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("2");

});