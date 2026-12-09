import { test, expect } from '@playwright/test';

interface Fruits {
    id: number,
    name: string
}


const fruits: Fruits [] = [

    { "id": 101, "name": "Mango" },
    { "id": 102, "name": "Pineapple" },
    { "id": 103, "name": "Watermelon" },
    { "id": 200, "name": "Papaya"}

]

test('Display mocked fruit from API', async ({ page }) => {
    
     await page.route('**/api/v1/fruits', async (route) => {

        await route.fulfill ({

            status:200,
            json: [{

                id: 100,
                name: 'Dragonfruit'

            }]
        });
     });

     await page.goto('https://demo.playwright.dev/api-mocking/');

     await expect(page.getByText('Dragonfruit', {
        exact:true
     })).toBeVisible();

});


test('Display mocked fruits from API', async ({ page }) => {
    
     await page.route('**/api/v1/fruits', async (route) => {

        await route.fulfill ({

            status:200,
            json: fruits

        });
     });

     await page.goto('https://demo.playwright.dev/api-mocking/');

     for (const fruit of fruits){
        await expect(page.getByText(fruit.name, {exact: true}))
            .toBeVisible();
     }

     await expect(page.getByText('Dragonfruit', {
    exact: true
})).toHaveCount(0);
});


test('Add a fruit to the original API response', async ({ page }) => {

    let originalFruits: Fruits[] = [];
    
     await page.route('**/api/v1/fruits', async (route) => {

        const response = await route.fetch();

        const jsonResponse: Fruits[] = await response.json();

        originalFruits = [...jsonResponse];

        jsonResponse.push(fruits[3]);

        await route.fulfill({

            response: response,
            json: jsonResponse

        });
     });

     await page.goto('https://demo.playwright.dev/api-mocking/');


     await expect(page.getByText('Papaya', {exact:true})).toBeVisible();

     for (const originalFruit of originalFruits) {
        await(expect(page.getByText(originalFruit.name, {exact: true}))).toBeVisible();
     }

     await expect(page.getByRole('listitem')).toHaveCount(originalFruits.length + 1);
});


test('Simulate network failure', async ({ page }) => {

    const failedRequest = page.waitForEvent('requestfailed', {
        predicate: request =>
            request.url().endsWith('/api/v1/fruits')
    });



     await page.route('**/api/v1/fruits', async (route) => {

        await route.abort();

     });

        
      await page.goto('https://demo.playwright.dev/api-mocking/');
     const request = await failedRequest;

    expect(request.failure()).not.toBeNull();

});

test('Allow original request', async ({ page }) => {

   await page.route('**/api/v1/fruits', async (route) => {

        await route.continue();

     });

     await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('Apple', {
    exact: true
})).toBeVisible();

    await expect(page.getByText('Banana', {
    exact: true
})).toBeVisible();

});


