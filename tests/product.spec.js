const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const ProductPage = require('../pages/ProductPage');

const data = require('../utils/testData');

test('Sort Product Low To High', async ({ page }) => {

    const login = new LoginPage(page);

    const product = new ProductPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.validPassword);

    await product.sortLowToHigh();

});

test('Sort Product A To Z', async ({ page }) => {

    const login = new LoginPage(page);

    const product = new ProductPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.validPassword);

    await product.sortAToZ();

});