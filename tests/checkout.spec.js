const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const ProductPage = require('../pages/ProductPage');

const CartPage = require('../pages/CartPage');

const CheckoutPage = require('../pages/CheckoutPage');

const data = require('../utils/testData');

test('Complete Checkout', async ({ page }) => {

    const login = new LoginPage(page);

    const product = new ProductPage(page);

    const cart = new CartPage(page);

    const checkout = new CheckoutPage(page);

    await login.openWebsite();

    await login.login(data.validUser, data.validPassword);

    await product.addBackpack();

    await product.openCart();

    await cart.clickCheckout();

    await checkout.enterDetails(
        data.firstName,
        data.lastName,
        data.postalCode
    );

    await checkout.completeOrder();

    await expect(page.locator(".complete-header"))
        .toHaveText("Thank you for your order!");

});