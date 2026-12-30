import selectors from './selectors.js';

/**
 * Extracts the integer rupee amount from a currency label such as "₹. 100000".
 * @param {string} text - Displayed price or total text.
 * @returns {number} Parsed integer amount.
 */
function parseAmount(text) {
    const digits = text.replaceAll(/[^\d]/g, '');
    return Number(digits);
}

/** The cart, listing the products, quantities, prices and totals before checkout. */
class CartPage {
    /**
     * Checks that the cart lists exactly these products, in this order.
     * @param {string[]} products - The expected product names.
     */
    shouldList(products) {
        cy.get(selectors.productName).should(($names) => {
            const names = Array.from($names, (name) => name.textContent.trim());
            expect(names).to.deep.equal(products);
        });
    }

    /**
     * Checks that the cart lists exactly these items with their quantities, unit prices and row totals.
     * @param {Array<{product: string, quantity: number, price: number, total: number}>} expectedItems - Expected cart rows.
     */
    shouldListItems(expectedItems) {
        cy.get(selectors.productRow).should(($rows) => {
            const actualItems = Array.from($rows, (row) => ({
                product: row.querySelector(selectors.productName).textContent.trim(),
                quantity: Number(row.querySelector(selectors.quantityInput).value),
                price: parseAmount(row.querySelector(selectors.unitPrice).textContent),
                total: parseAmount(row.querySelector(selectors.rowTotal).textContent),
            }));
            expect(actualItems).to.deep.equal(expectedItems);
        });
    }

    /**
     * Checks the quantity, unit price and row total for one product in the cart.
     * @param {string} product - The product name.
     * @param {number} quantity - The expected quantity.
     * @param {number} price - The expected unit price.
     * @param {number} total - The expected row total.
     */
    shouldShowRow(product, quantity, price, total) {
        cy.contains(selectors.productRow, product).should(($row) => {
            const row = $row[0];
            expect(Number(row.querySelector(selectors.quantityInput).value)).to.equal(quantity);
            expect(parseAmount(row.querySelector(selectors.unitPrice).textContent)).to.equal(price);
            expect(parseAmount(row.querySelector(selectors.rowTotal).textContent)).to.equal(total);
        });
    }

    /**
     * Checks the grand total displayed at the bottom of the cart.
     * @param {number} total - Expected total amount.
     */
    shouldShowTotal(total) {
        cy.get(selectors.cartTotal).should(($total) => {
            expect(parseAmount($total.text())).to.equal(total);
        });
    }

    /** Checks that the cart has no product rows. */
    shouldBeEmpty() {
        cy.get(selectors.productRow).should('have.length', 0);
    }

    /**
     * Changes the quantity of a product already in the cart.
     * @param {string} product - The product name.
     * @param {number} quantity - The new quantity to enter.
     */
    setQuantity(product, quantity) {
        cy.contains(selectors.productRow, product).find(selectors.quantityInput).clear();
        cy.contains(selectors.productRow, product).find(selectors.quantityInput).type(String(quantity));
    }

    /**
     * Removes a product from the cart.
     * @param {string} product - The product name to remove.
     */
    remove(product) {
        cy.contains(selectors.productRow, product).find(selectors.removeButton).click();
    }

    /** Returns from the cart back to the shop page. */
    continueShopping() {
        cy.contains(selectors.continueShoppingButton, 'Continue Shopping').click();
    }

    /** Goes on to the delivery form. */
    checkout() {
        cy.get(selectors.checkoutButton).click();
    }
}

export default new CartPage();
