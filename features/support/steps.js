const {Given, When, Then} = require("@cucumber/cucumber")
const {expect, chromium} = require("@playwright/test")


Given('I navigate to Ebay', async function() {
    await this.page.goto("https://www.ebay.com/")
});

When('I click on all categories', async function () {
    await this.productsCart.clickAllCategory();
});


Then('I capture all options available', async function () {
    await this.productsCart.captureAllOptions();
});