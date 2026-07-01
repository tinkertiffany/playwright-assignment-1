class CartPage {

    constructor(page) {

        this.page = page;

        this.checkout = "#checkout";

        this.remove = "#remove-sauce-labs-backpack";

    }

    async clickCheckout() {

        await this.page.click(this.checkout);

    }

    async removeProduct() {

        await this.page.click(this.remove);

    }

}

module.exports = CartPage;