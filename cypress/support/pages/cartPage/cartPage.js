import shopSelectors from '@pages/shopPage/selectors.js';
import { parseAmount } from '@utils/amounts.js';
import { replaceText } from '@utils/forms.js';
import { assertNoUnknownKeys, assertOneOf } from '@utils/options.js';

import selectors from './selectors.js';

const LEAVE_BY = ['continueShopping', 'checkout'];

/**
 * The cart before checkout.
 */
class CartPage {
    /**
     * Sets quantities, removes products, then leaves the cart, as asked.
     * @param {object} [config] - Actions.
     * @param {Record<string, number | ''>} [config.quantities] - By product; `''` empties.
     * @param {string[]} [config.remove] - Products to remove.
     * @param {'continueShopping' | 'checkout'} [config.leave] - Exit button.
     * @example
     * cartPage.configureCart({ quantities: { 'iphone X': 2 }, remove: ['Blackberry'], leave: 'checkout' });
     */
    configureCart({ quantities = {}, remove = [], leave, ...unknown } = {}) {
        assertNoUnknownKeys('configureCart', unknown);
        Object.entries(quantities).forEach(([product, quantity]) => {
            if (quantity !== '' && !Number.isInteger(quantity)) {
                const refused = `quantity of "${product}" must be a whole number or '', got ${quantity}.`;
                throw new Error(`configureCart: ${refused}`);
            }
        });
        assertOneOf('configureCart', 'leave', leave, LEAVE_BY);

        Object.entries(quantities).forEach(([product, quantity]) => {
            replaceText(
                () => cy.contains(selectors.productRow, product).find(selectors.quantityInput),
                String(quantity),
            );
        });
        remove.forEach((product) => this.#removeProduct(product));
        if (leave !== undefined) {
            this.#leaveCart(leave);
        }
    }

    /**
     * Checks the given values, and always the sums.
     * @param {object} [expected] - Expected values.
     * @param {Array<{product: string, quantity: number, price: number, total: number}>} [expected.items] - All rows.
     * @param {Array<{product: string, quantity?: number, price?: number, total?: number}>} [expected.rows] - Some rows.
     * @param {number} [expected.total] - Grand total.
     * @example
     * cartPage.checkCart({ rows: [{ product: 'iphone X', quantity: 2, total: 200000 }], total: 200000 });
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
     * Reads the product rows.
     * @param {HTMLElement} panel - Cart table.
     * @returns {Array<{product: string, quantity: string, price: number, total: number}>} Rows as shown.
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
     * Removes a product's row.
     * @param {string} product - Product name.
     */
    #removeProduct(product) {
        cy.contains(selectors.productRow, product).find(selectors.removeButton).click();
        cy.contains(selectors.productRow, product).should('not.exist');
    }

    /**
     * Leaves the cart and waits for the next view.
     * @param {'continueShopping' | 'checkout'} button - Exit button.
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
