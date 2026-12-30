import selectors from './selectors.js';

/** The product list, with the cart button in the top bar. */
class ShopPage {
    /** Opens the shop. */
    open() {
        cy.visit('shop');
    }

    /**
     * Adds one product to the cart.
     * @param {string} product - The name on the product card.
     */
    addToCart(product) {
        cy.contains(selectors.productCard, product).find(selectors.addToCartButton).click();
    }

    /** Opens the cart. */
    openCart() {
        cy.get(selectors.cartButton).click();
    }

    /**
     * Checks that the shop is displayed with the expected cart badge count.
     * @param {number} count - Expected number of items shown on the cart button.
     */
    shouldShowCartCount(count) {
        cy.get(selectors.productCard).should('be.visible');
        cy.get(selectors.cartButton).should('contain.text', `Checkout ( ${count} )`);
    }
}

export default new ShopPage();
