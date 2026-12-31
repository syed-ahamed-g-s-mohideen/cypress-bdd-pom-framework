import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import cartPage from '@pages/cartPage/cartPage.js';
import { toCartItems } from '@utils/tables.js';

/**
 * Sets a quantity.
 * @param {string} product - Product name.
 * @param {number} quantity - New quantity.
 */
When('I set the quantity of {string} to {int}', (product, quantity) => {
    cartPage.configureCart({ quantities: { [product]: quantity } });
});

/**
 * Empties a quantity.
 * @param {string} product - Product name.
 */
When('I empty the quantity box of {string}', (product) => {
    cartPage.configureCart({ quantities: { [product]: '' } });
});

/**
 * Removes a product.
 * @param {string} product - Product name.
 */
When('I remove {string} from the cart', (product) => {
    cartPage.configureCart({ remove: [product] });
});

/**
 * Returns to the shop.
 */
When('I continue shopping', () => {
    cartPage.configureCart({ leave: 'continueShopping' });
});

/**
 * Checks out.
 */
When('I check out', () => {
    cartPage.configureCart({ leave: 'checkout' });
});

/**
 * Checks all rows and the total.
 * @param {number} total - Grand total.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Expected rows.
 */
Then('the cart totals {int} and lists these items:', (total, table) => {
    cartPage.checkCart({ items: toCartItems(table.hashes()), total });
});

/**
 * Checks one row and the total.
 * @param {string} product - Product name.
 * @param {number} quantity - Quantity.
 * @param {number} price - Unit price.
 * @param {number} rowTotal - Row total.
 * @param {number} total - Grand total.
 */
Then(
    'the cart shows {string} with quantity {int}, price {int}, row total {int} and cart total {int}',
    (product, quantity, price, rowTotal, total) => {
        cartPage.checkCart({ rows: [{ product, quantity, price, total: rowTotal }], total });
    },
);

/**
 * Checks the total.
 * @param {number} total - Grand total.
 */
Then('the cart total is {int}', (total) => {
    cartPage.checkCart({ total });
});

/**
 * Checks an empty cart.
 */
Then('the cart is empty', () => {
    cartPage.checkCart({ items: [], total: 0 });
});
