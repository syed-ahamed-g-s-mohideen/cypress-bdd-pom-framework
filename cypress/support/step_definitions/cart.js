import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import cartPage from '@pages/cartPage/cartPage.js';
import { toCartItems } from '@utils/tables.js';

/**
 * Types a quantity for one product.
 * @param {string} product - The product name.
 * @param {number} quantity - The new quantity.
 */
When('I set the quantity of {string} to {int}', (product, quantity) => {
    cartPage.configureCart({ quantities: { [product]: quantity } });
});

/**
 * Empties the quantity box of one product.
 * @param {string} product - The product name.
 */
When('I empty the quantity box of {string}', (product) => {
    cartPage.configureCart({ quantities: { [product]: '' } });
});

/**
 * Removes one product.
 * @param {string} product - The product name.
 */
When('I remove {string} from the cart', (product) => {
    cartPage.configureCart({ remove: [product] });
});

/**
 * Goes back to the shop from the cart.
 */
When('I continue shopping', () => {
    cartPage.configureCart({ leave: 'continueShopping' });
});

/**
 * Goes on from the cart to the delivery form.
 */
When('I check out', () => {
    cartPage.configureCart({ leave: 'checkout' });
});

/**
 * Checks every row of the cart and the grand total.
 * @param {number} total - Expected grand total.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Every row, in order, with the columns
 *     product, quantity, price and total.
 */
Then('the cart totals {int} and lists these items:', (total, table) => {
    cartPage.checkCart({ items: toCartItems(table.hashes()), total });
});

/**
 * Checks one row of the cart and the grand total.
 * @param {string} product - The product name.
 * @param {number} quantity - Expected quantity.
 * @param {number} price - Expected unit price.
 * @param {number} rowTotal - Expected row total.
 * @param {number} total - Expected grand total.
 */
Then(
    'the cart shows {string} with quantity {int}, price {int}, row total {int} and cart total {int}',
    (product, quantity, price, rowTotal, total) => {
        cartPage.checkCart({ rows: [{ product, quantity, price, total: rowTotal }], total });
    },
);

/**
 * Checks the grand total.
 * @param {number} total - Expected total.
 */
Then('the cart total is {int}', (total) => {
    cartPage.checkCart({ total });
});

/**
 * Checks that the cart has no rows and a total of zero.
 */
Then('the cart is empty', () => {
    cartPage.checkCart({ items: [], total: 0 });
});
