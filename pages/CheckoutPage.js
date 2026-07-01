class CheckoutPage {

    constructor(page) {

        this.page = page;

        this.firstName = "#first-name";

        this.lastName = "#last-name";

        this.zip = "#postal-code";

        this.continue = "#continue";

        this.finish = "#finish";

        this.completeMessage = ".complete-header";

    }

    async enterDetails(first, last, zip) {

        await this.page.fill(this.firstName, first);

        await this.page.fill(this.lastName, last);

        await this.page.fill(this.zip, zip);

    }

    async completeOrder() {

        await this.page.click(this.continue);

        await this.page.click(this.finish);

    }

}

module.exports = CheckoutPage;