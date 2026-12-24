import selectors from './selectors.js';

/** The cart, listing the products before checkout. */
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

    /** Goes on to the delivery form. */
    checkout() {
        cy.get(selectors.checkoutButton).click();
    }
}

export default new CartPage();
