export class InventoryPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.pageTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.shoppingCart = page.locator('.shopping_cart_link');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async getProductCount() {
        return await this.productItems.count();
    }

    async openCart() {
        await this.shoppingCart.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }
}
