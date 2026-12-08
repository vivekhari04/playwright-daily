import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    private addToCartButton: Locator;
    private shoppingCartLink: Locator;

    constructor(private page: Page) {
        this.addToCartButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
        this.shoppingCartLink = page.getByTestId('shopping-cart-link');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async openCart() {
        await this.shoppingCartLink.click();
    }
}
