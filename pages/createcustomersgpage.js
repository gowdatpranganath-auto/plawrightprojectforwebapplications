class CreateCustomerSGPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator("//input[@name='username']");
        this.password = page.locator("//input[@name='password']");
        this.loginButton = page.locator("//button[normalize-space()='Sign In']");
        this.customerManagementLink = page.locator("//a[text()='Customers']");
        this.createCustomerButton = page.locator("//a[text()='Add Customer']");
        this.customerNameInput = page.locator("//input[@placeholder='Enter Customer Name']");
        this.customerEmailInput = page.locator("//input[@placeholder='Enter EmailId']");
        this.customerLocationInput = page.locator("//input[@placeholder='Enter Location']");
        this.customerDescriptionInput = page.locator("//input[@placeholder='Enter Description']");
        this.saveCustomerButton = page.getByRole("button", { name: "Save" });
        this.customerList = page.locator("//table/descendant::tbody/descendant::tr[1]/descendant::td[2]");
        this.deleteCustomerButton = page.locator("//table/descendant::tbody/descendant::tr/descendant::td[text()='John Dooooo']/following-sibling::td/descendant::button[text()='Edit']");
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async openCustomerManagement() {
        await this.customerManagementLink.click();
    }

    async createNewCustomer(name, email, location, description) {
        await this.createCustomerButton.click();
        await this.customerNameInput.fill(name);
        await this.customerEmailInput.fill(email);
        await this.customerLocationInput.fill(location);
        await this.customerDescriptionInput.fill(description);
    }

    async saveCustomer() {
        await this.saveCustomerButton.click();
    }

    async verifyCustomerCreated() {
        const customerListText = await this.customerList.textContent();
        return customerListText
    }

    async customerActionButton(customerName, buttonText) {
        return await this.page.locator(
            "//table//tbody//tr[td[normalize-space(text())='${customerName}']]//button[normalize-space(text())='${buttonText}']"
        );
    }
    async clickDelete(customerName) {
        await this.customerActionButton(customerName, 'Delete').click();
        await this.page.waitForTimeout(2000);
        await this.page.once('dialog', async dialog => {
            console.log('Dialog message:', dialog.message());
            await dialog.accept();   // OK. Use dialog.dismiss() for Cancel
        });
    }
}

module.exports = { CreateCustomerSGPage }
