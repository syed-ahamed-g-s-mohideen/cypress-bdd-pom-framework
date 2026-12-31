import shopSelectors from '@pages/shopPage/selectors.js';
import { parseAmount } from '@utils/amounts.js';
import { assertNoUnknownKeys } from '@utils/options.js';

import selectors from './selectors.js';

const LEAVE_BY = ['continueShopping', 'checkout'];

/**
 * The cart, listing the products, quantities, prices and totals before checkout.
 */
class CartPage {
    /**
     * Edits the cart and, when asked, leaves it. Quantities are set first, then products are removed, then the page is
     * left. Each change is verified. A key left out is left alone.
     * @param {object} [config] - What to do.
     * @param {Record<string, number | ''>} [config.quantities] - New quantity for each product name. `''` empties the
     *     box. A negative number is typed as it is, to show what the shop makes of it.
     * @param {string[]} [config.remove] - Products to remove.
     * @param {'continueShopping' | 'checkout'} [config.leave] - The button to leave the cart by.
     * @returns {void}
     * @throws {Error} When a quantity is not a whole number or `''`, or `leave` is not one of the two buttons.
     * @example
     * cartPage.configureCart({ quantities: { 'iphone X': 2 }, remove: ['Blackberry'], leave: 'checkout' });
     */
    configureCart({ quantities = {}, remove = [], leave, ...unknown } = {}) {
        assertNoUnknownKeys('configureCart', unknown);
        Object.entries(quantities).forEach(([product, quantity]) => {
            if (quantity !== '' && !Number.isInteger(quantity)) {
                throw new Error(`configureCart: quantity of "${product}" must be a whole number or '', got ${quantity}.`);
            }
        });
        if (leave !== undefined && !LEAVE_BY.includes(leave)) {
            throw new Error(`configureCart: "leave" must be one of ${LEAVE_BY.join(', ')}, got "${leave}".`);
        }

        Object.entries(quantities).forEach(([product, quantity]) => this.#configureQuantity(product, quantity));
        remove.forEach((product) => this.#removeProduct(product));
        if (leave !== undefined) {
            this.#leaveCart(leave);
        }
    }

    /**
     * Checks the cart as it is now. A key left out is not checked, but the sums always are: each row total is its
     * quantity times its price (when the box holds a quantity), and the grand total is the sum of the row totals.
     * @param {object} [expected] - What the cart should show.
     * @param {Array<{product: string, quantity: number, price: number, total: number}>} [expected.items] - Every row,
     *     in order.
     * @param {Array<{product: string, quantity?: number, price?: number, total?: number}>} [expected.rows] - Some of the
     *     rows, each with the values that matter.
     * @param {number} [expected.total] - The grand total.
     * @returns {void}
     * @example
     * cartPage.checkCart({ rows: [{ product: 'iphone X', quantity: 2, total: 200000 }], total: 200000 });
     * cartPage.checkCart({ items: [], total: 0 });
     */
    checkCart({ items, rows = [], total, ...unknown } = {}) {
        assertNoUnknownKeys('checkCart', unknown);
        cy.get(selectors.cartPanel).should(($panel) => {
            const actual = this.#readRows($panel[0]);
            const numbered = actual.map((row) => ({ ...row, quantity: Number(row.quantity) }));
            const grandTotal = parseAmount($panel[0].querySelector(selectors.cartTotal).textContent);
            const sumOfRows = actual.reduce((sum, row) => sum + row.total, 0);

            actual.filter((row) => row.quantity !== '').forEach((row) => {
                expect(row.total, `${row.product} row total`).to.equal(Number(row.quantity) * row.price);
            });
            expect(grandTotal, 'grand total is the sum of the rows').to.equal(sumOfRows);

            if (items !== undefined) {
                expect(numbered).to.deep.equal(items);
            }
            rows.forEach((expectedRow) => {
                const row = numbered.find((candidate) => candidate.product === expectedRow.product);
                expect(row, `a row for ${expectedRow.product}`).to.not.be.undefined;
                expect(row).to.include(expectedRow);
            });
            if (total !== undefined) {
                expect(grandTotal, 'grand total').to.equal(total);
            }
        });
    }

    /**
     * Reads the product rows of the cart panel.
     * @param {HTMLElement} panel - The cart table.
     * @returns {Array<{product: string, quantity: string, price: number, total: number}>} One entry for each row, with
     *     the quantity as typed in its box.
     */
    #readRows(panel) {
        return Array.from(panel.querySelectorAll(selectors.productRow), (row) => ({
            product: row.querySelector(selectors.productName).textContent.trim(),
            quantity: row.querySelector(selectors.quantityInput).value,
            price: parseAmount(row.querySelector(selectors.unitPrice).textContent),
            total: parseAmount(row.querySelector(selectors.rowTotal).textContent),
        }));
    }

    /**
     * Types a quantity into a product's box and verifies what the box then holds.
     * @param {string} product - The product name.
     * @param {number | ''} quantity - The new quantity, or `''` to leave the box empty.
     * @returns {void}
     */
    #configureQuantity(product, quantity) {
        cy.contains(selectors.productRow, product).find(selectors.quantityInput).clear();
        if (quantity !== '') {
            cy.contains(selectors.productRow, product).find(selectors.quantityInput).type(String(quantity));
        }
        cy.contains(selectors.productRow, product).find(selectors.quantityInput).should('have.value', String(quantity));
    }

    /**
     * Presses "Remove" on a product and verifies that its row is gone.
     * @param {string} product - The product name.
     * @returns {void}
     */
    #removeProduct(product) {
        cy.contains(selectors.productRow, product).find(selectors.removeButton).click();
        cy.contains(selectors.productRow, product).should('not.exist');
    }

    /**
     * Leaves the cart and verifies that the next view is shown. "Continue Shopping" leads back to the products, the
     * checkout button leads on to delivery.
     * @param {'continueShopping' | 'checkout'} button - Which button to press.
     * @returns {void}
     */
    #leaveCart(button) {
        if (button === 'checkout') {
            cy.get(selectors.checkoutButton).click();
            cy.get(selectors.cartPanel).should('not.exist');
            return;
        }
        cy.contains(selectors.continueShoppingButton, 'Continue Shopping').click();
        cy.get(shopSelectors.productCard).should('be.visible');
        cy.get(selectors.cartPanel).should('not.exist');
    }
}

export default new CartPage();
