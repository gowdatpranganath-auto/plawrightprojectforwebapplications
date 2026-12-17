const { Before, After, setDefaultTimeout } = require("@cucumber/cucumber")
const { chromium, expect } = require("@playwright/test")
const { ProductsCart } = require("./../../pages/productcart")
const { CreateCustomerSGPage } = require("./../../pages/createcustomersgpage")

let page, context;
setDefaultTimeout(30000);
Before(async function () {
    const browser = await chromium.launch({
        headless: !!process.env.CI
    })
    const context = await browser.newContext()
    this.page = await context.newPage()
    this.productCart = new ProductsCart(this.page);
    this.createCustomerSGPage = new CreateCustomerSGPage(this.page);
});

After(async function () {
    await this.page.close()
})