
import {Page,Locator} from '@playwright/test';
export class CartPage{
    private checkoutButton : Locator;

    constructor (private page:Page){
        this.checkoutButton = page.getByTestId('checkout');
    }

    async checkout() {

        await this.checkoutButton.click();
    }
}