class ProductsCart {
    constructor(page) {
        this.page = page;
        this.allCategory = page.locator("//option[text()='All Categories']");      
    }

    async clickAllCategory() {
        await this.allCategory.click();
        await this.page.waitForTimeout(2000);
    }

    async captureAllOptions() {
        const values =await this.page.$$("//option[text()='All Categories']")
        for(let i=0; i<values.length; i++){
            const optionText = await values[i].textContent();
            console.log(optionText);
        }
    }
}

module.exports = {ProductsCart}