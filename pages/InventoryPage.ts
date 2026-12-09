import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    getAddToCartButton(productId: string): Locator {
        return this.page.getByTestId(`add-to-cart-${productId}`);
    }

    async addToCart(productId: string): Promise<void> {
        await this.getAddToCartButton(productId).click();
    }
}