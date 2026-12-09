import { test, expect } from '../fixtures/fixtures';

interface NegativeLoginScenario {
    name: string,
    username: string,
    password: string,
    expectedError: string
}

const negativeLoginScenarios : NegativeLoginScenario[] = [
    {
        name: 'Invalid password',
        username: 'standard_user',
        password: 'secret_sauc',
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
    },
    {
        name: 'Locked out account',
        username: 'locked_out_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Sorry, this user has been locked out.'
    },
    {
        name: 'Empty username',
        username: '',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Username is required'
    },
    {
        name: 'Empty password',
        username: 'standard_user',
        password: '',
        expectedError: 'Epic sadface: Password is required'
    },
    {
        name: 'Invalid username',
        username: 'invalid_user',
        password: 'secret_sauce',
        expectedError: 'Epic sadface: Username and password do not match any user in this service'
    }
];

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
});

test('Successful login with valid credentials', async ({page,loginPage}) => {

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await expect(page.getByText('Products', {exact: true})).toBeVisible();

});

for (const scenario of negativeLoginScenarios) {

    test(scenario.name, async ({ page , loginPage }) => {
        await loginPage.login(
            scenario.username,
            scenario.password
        );

        await expect(page.getByText(scenario.expectedError, {exact: true}))
            .toBeVisible();

        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
}