class ProductPage {

    constructor(page) {

        this.page = page;

        this.backpack = "#add-to-cart-sauce-labs-backpack";

        this.bikeLight = "#add-to-cart-sauce-labs-bike-light";

        this.cart = ".shopping_cart_link";

        this.sort = ".product_sort_container";

    }

    async addBackpack() {

        await this.page.click(this.backpack);

    }

    async addBikeLight() {

        await this.page.click(this.bikeLight);

    }

    async openCart() {

        await this.page.click(this.cart);

    }

    async sortLowToHigh() {

        await this.page.selectOption(this.sort, "lohi");

    }

    async sortAToZ() {

        await this.page.selectOption(this.sort, "az");

    }

}

module.exports = ProductPage;