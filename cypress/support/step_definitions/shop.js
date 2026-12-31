import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import shopPage from '@pages/shopPage/shopPage.js';

/**
 * Loads the shop.
 */
Given('I am on the shop page', () => {
    shopPage.configureShop({ visit: true });
});

/**
 * Loads the shop, adds each product of a one column table and opens the cart.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Product names.
 */
Given('my cart holds:', (table) => {
    shopPage.configureShop({ visit: true, add: table.raw().flat(), openCart: true });
});

/**
 * Adds one product on the shop page already open.
 * @param {string} product - The name on the product card.
 */
When('I add {string} to the cart', (product) => {
    shopPage.configureShop({ add: [product] });
});

/**
 * Opens the cart from the shop.
 */
When('I open the cart', () => {
    shopPage.configureShop({ openCart: true });
});

/**
 * Checks the product cards against a table with the columns name and price.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Every card, in order.
 */
Then('the shop offers these products:', (table) => {
    shopPage.checkShop({ products: table.hashes() });
});

/**
 * Checks that the shop is shown, with a number on its cart button.
 * @param {number} count - Items in the cart.
 */
Then('I am back on the shop page with {int} items in the cart', (count) => {
    shopPage.checkShop({ listShown: true, cartCount: count });
});

/**
 * Checks the number on the cart button, wherever it is shown.
 * @param {number} count - Items in the cart.
 */
Then('the cart button counts {int} items', (count) => {
    shopPage.checkShop({ cartCount: count });
});
