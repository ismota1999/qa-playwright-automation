import { test as setup, expect } from '../fixtures/fixtures';

setup('Authenticate standard user', async ({page, loginPage}) => {

    await loginPage.goto();

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(
        'https://www.saucedemo.com/inventory.html'
    );

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });
});