import cartSelectors from '@pages/cartPage/selectors.js';
import { applyGiven, assertNoUnknownKeys } from '@utils/options.js';

import selectors from './selectors.js';

/**
 * The shop page.
 */
class ShopPage {
    /**
     * Loads the shop, adds products and opens the cart, as asked.
     * @param {object} [config] - Actions.
     * @param {boolean} [config.visit] - Loads the page first.
     * @param {string[]} [config.add] - Product names; repeats add again.
     * @param {boolean} [config.openCart] - Opens the cart.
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
     * Checks the given values.
     * @param {object} [expected] - Expected values.
     * @param {boolean} [expected.listShown] - Cards are visible.
     * @param {Array<{name: string, price: string}>} [expected.products] - All cards, in order.
     * @param {number} [expected.cartCount] - Cart button number.
     * @example
     * shopPage.checkShop({ listShown: true, cartCount: 0 });
     */
    checkShop({ listShown, products, cartCount, ...unknown } = {}) {
        assertNoUnknownKeys('checkShop', unknown);
        if (listShown) {
            cy.get(selectors.productCard).should('be.visible');
        }
        applyGiven([
            [products, (cards) => this.#checkProducts(cards)],
            [cartCount, (count) => this.#checkCartCount(count)],
        ]);
    }

    /**
     * Checks every product card.
     * @param {Array<{name: string, price: string}>} products - Expected, in order.
     */
    #checkProducts(products) {
        cy.get(selectors.productCard).should(($cards) => {
            const actual = Array.from($cards, (card) => ({
                name: card.querySelector(selectors.productName).textContent.trim(),
                price: card.querySelector(selectors.productPrice).textContent.trim(),
            }));
            expect(actual).to.deep.equal(products);
        });
    }

    /**
     * Adds products and checks the count.
     * @param {string[]} products - Product names.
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
     * Checks the cart button number.
     * @param {number} count - Expected items.
     */
    #checkCartCount(count) {
        cy.get(selectors.cartButton).should(($button) => {
            // The label ends in screen reader text.
            const shown = /Checkout \(\s*(\d+)\s*\)/.exec($button.text())?.[1];
            expect(shown, 'count on the cart button').to.equal(String(count));
        });
    }
}

export default new ShopPage();
