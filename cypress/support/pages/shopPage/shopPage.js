import cartSelectors from '@pages/cartPage/selectors.js';
import { assertNoUnknownKeys } from '@utils/options.js';

import selectors from './selectors.js';

/**
 * The product list, with the cart button in the top bar.
 */
class ShopPage {
    /**
     * Sets up the shop: loads it, adds products and presses the cart button, in that order. A key left out is left
     * alone. The count on the cart button is verified after adding, and the cart view after opening it.
     * @param {object} [config] - What to do.
     * @param {boolean} [config.visit] - Loads the shop page first.
     * @param {string[]} [config.add] - Names on the product cards, one press each. A name listed twice is added twice.
     * @param {boolean} [config.openCart] - Opens the cart.
     * @returns {void}
     * @throws {Error} When `add` is not a list of names, or on a key that is not listed here.
     * @example
     * shopPage.configureShop({ visit: true, add: ['iphone X', 'Blackberry'], openCart: true });
     */
    configureShop({ visit, add, openCart, ...unknown } = {}) {
        assertNoUnknownKeys('configureShop', unknown);
        if (add !== undefined && !(Array.isArray(add) && add.every((name) => typeof name === 'string' && name))) {
            throw new Error(`configureShop: "add" must be a list of product names, got ${JSON.stringify(add)}.`);
        }
        if (visit) {
            cy.visit('shop');
            cy.get(selectors.productCard).should('be.visible');
        }
        if (add !== undefined) {
            this.#addProducts(add);
        }
        if (openCart) {
            cy.get(selectors.cartButton).click();
            cy.get(cartSelectors.cartPanel).should('be.visible');
        }
    }

    /**
     * Checks the product list as it is now. A key left out is not checked.
     * @param {object} [expected] - What the shop should show.
     * @param {boolean} [expected.listShown] - `true` when the product cards must be on screen.
     * @param {Array<{name: string, price: string}>} [expected.products] - Every product card, in order.
     * @param {number} [expected.cartCount] - The number on the cart button, which the delivery view has too.
     * @returns {void}
     * @example
     * shopPage.checkShop({ listShown: true, cartCount: 0 });
     */
    checkShop({ listShown, products, cartCount, ...unknown } = {}) {
        assertNoUnknownKeys('checkShop', unknown);
        if (listShown) {
            cy.get(selectors.productCard).should('be.visible');
        }
        if (products !== undefined) {
            cy.get(selectors.productCard).should(($cards) => {
                const actual = Array.from($cards, (card) => ({
                    name: card.querySelector(selectors.productName).textContent.trim(),
                    price: card.querySelector(selectors.productPrice).textContent.trim(),
                }));
                expect(actual).to.deep.equal(products);
            });
        }
        if (cartCount !== undefined) {
            this.#checkCartCount(cartCount);
        }
    }

    /**
     * Presses "Add" on each product in turn and verifies that the cart button counted every press.
     * @param {string[]} products - Names on the product cards.
     * @returns {void}
     */
    #addProducts(products) {
        cy.get(selectors.cartButton).invoke('text').then((text) => {
            const before = Number(/\d+/.exec(text)[0]);
            products.forEach((product) => {
                cy.contains(selectors.productCard, product).find(selectors.addToCartButton).click();
            });
            this.#checkCartCount(before + products.length);
        });
    }

    /**
     * Checks the number on the cart button.
     * @param {number} count - Expected number of items.
     * @returns {void}
     */
    #checkCartCount(count) {
        cy.get(selectors.cartButton).should(($button) => {
            // The label ends in screen reader text, so only the number is compared.
            const shown = /Checkout \(\s*(\d+)\s*\)/.exec($button.text())?.[1];
            expect(shown, 'count on the cart button').to.equal(String(count));
        });
    }
}

export default new ShopPage();
