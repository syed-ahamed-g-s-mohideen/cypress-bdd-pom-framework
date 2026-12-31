import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import shopPage from '@pages/shopPage/shopPage.js';

/**
 * Loads the shop.
 */
Given('I am on the shop page', () => {
    shopPage.configureShop({ visit: true });
});

/**
 * Fills and opens the cart.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Product names.
 */
Given('my cart holds:', (table) => {
    shopPage.configureShop({ visit: true, add: table.raw().flat(), openCart: true });
});

/**
 * Adds one product.
 * @param {string} product - Product name.
 */
When('I add {string} to the cart', (product) => {
    shopPage.configureShop({ add: [product] });
});

/**
 * Opens the cart.
 */
When('I open the cart', () => {
    shopPage.configureShop({ openCart: true });
});

/**
 * Checks the product cards.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Names and prices.
 */
Then('the shop offers these products:', (table) => {
    shopPage.checkShop({ products: table.hashes() });
});

/**
 * Checks the shop and cart count.
 * @param {number} count - Cart items.
 */
Then('I am back on the shop page with {int} items in the cart', (count) => {
    shopPage.checkShop({ listShown: true, cartCount: count });
});

/**
 * Checks the cart count.
 * @param {number} count - Cart items.
 */
Then('the cart button counts {int} items', (count) => {
    shopPage.checkShop({ cartCount: count });
});
