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
}

export default new ShopPage();
