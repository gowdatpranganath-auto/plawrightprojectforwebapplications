const {Given, When, Then} = require("@cucumber/cucumber")
const {expect, chromium} = require("@playwright/test")

Given('I am on the SG testing website', async function () {
    await this.page.goto("https://sgtestinginstituteapp.onrender.com/");
    await this.page.waitForTimeout(2000);
    await this.createCustomerSGPage.login("ranganathtp", "ranga@123");
    await this.page.waitForTimeout(2000);
});

When('I open the customer management page', async function () {
    await this.createCustomerSGPage.openCustomerManagement();
    await this.page.waitForTimeout(2000);
});

When('I choose to create a new customer', async function () {
    await this.createCustomerSGPage.openCustomerManagement();
    await this.page.waitForTimeout(2000);
});

When('I enter the customer details', async function () {
    await this.createCustomerSGPage.createNewCustomer("John Dooooo", "johndoooooo@gmail.com", "Singapore", "Test customer");
    await this.page.waitForTimeout(2000);
});

When('I save the customer', async function () {
    await this.createCustomerSGPage.saveCustomer();
    await this.page.waitForTimeout(2000);
});

Then('I should see the customer in the customer list', async function () {
    const customerListText = await this.createCustomerSGPage.verifyCustomerCreated();
    await expect(customerListText).toContain("John Dooooo");
    await this.page.waitForTimeout(2000);
});

Then('I delete the customer', async function () {
    await this.createCustomerSGPage.clickDelete("John Doooooo");
    await this.page.waitForTimeout(2000);
});