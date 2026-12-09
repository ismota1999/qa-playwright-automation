import { test, expect} from '../fixtures/fixtures'

test.use({
    storageState: 'playwright/.auth/user.json'
})

const products = [
    'sauce-labs-backpack',
    'sauce-labs-bike-light',
    'sauce-labs-bolt-t-shirt'
];

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page).toHaveURL(
        'https://www.saucedemo.com/inventory.html'
    );

    await expect(page.getByText('Products', {
        exact: true
    })).toBeVisible();

});

for (const product of products) {
    test(`Successfully add ${product} to the cart`, async ({
        page,
        inventoryPage
    }) => {
        await inventoryPage.addToCart(product);

        await expect(page.getByRole('button', {
            name: 'Cart, 1 items',
            exact: true
        })).toBeVisible();
    });
}

test('Successfully add 2 products to the cart', async ({page, inventoryPage}) => {
    await inventoryPage.addToCart(products[1]);

    await inventoryPage.addToCart(products[0]);

    await expect(page.getByRole('button', {name: 'Cart, 2 items', exact: true})).toBeVisible();
});

test(`Successfully add multiple products to the cart!`, async ({ page, inventoryPage }) => {
    for (const product of products){
        await inventoryPage.addToCart(product);
    }

    await expect(page.getByRole('button', { name: `Cart, ${products.length} items`, exact: true})).toBeVisible();
});
