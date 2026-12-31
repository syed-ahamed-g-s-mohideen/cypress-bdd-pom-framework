import { assertNoUnknownKeys } from '@utils/options.js';
import { exactText } from '@utils/text.js';

import selectors from './selectors.js';

const TERMS_DIALOG_STATES = ['open', 'closed'];

/**
 * The delivery form that places the order.
 */
class DeliveryPage {
    /**
     * Fills in the delivery form, in the order of the keys below. A key left out is left alone. Each step waits for
     * what it produces.
     * @param {object} [config] - What to do.
     * @param {string} [config.search] - Types this into the empty country box and waits for the search to finish,
     *     without picking a suggestion.
     * @param {string} [config.country] - The full country name, picked from the suggestions once all but its last
     *     letter is set in the box and that letter is typed. `''` empties the box.
     * @param {boolean} [config.acceptTerms] - Whether the terms box ends up ticked.
     * @param {'open' | 'closed'} [config.termsDialog] - Opens the terms from their link, or closes them.
     * @param {boolean} [config.purchase] - Presses "Purchase" and waits for the confirmation.
     * @param {boolean} [config.dismissConfirmation] - Closes the confirmation.
     * @returns {void}
     * @throws {Error} When `termsDialog` is not 'open' or 'closed', or on a key that is not listed here.
     * @example
     * deliveryPage.configureDelivery({ country: 'India', acceptTerms: true, purchase: true });
     */
    configureDelivery({ search, country, acceptTerms, termsDialog, purchase, dismissConfirmation, ...unknown } = {}) {
        assertNoUnknownKeys('configureDelivery', unknown);
        if (termsDialog !== undefined && !TERMS_DIALOG_STATES.includes(termsDialog)) {
            throw new Error(`configureDelivery: "termsDialog" must be 'open' or 'closed', got "${termsDialog}".`);
        }
        if (search !== undefined) {
            this.#searchCountry(search);
        }
        if (country !== undefined) {
            this.#configureCountry(country);
        }
        if (acceptTerms !== undefined) {
            this.#configureTerms(acceptTerms);
        }
        if (termsDialog !== undefined) {
            this.#configureTermsDialog(termsDialog);
        }
        if (purchase) {
            cy.get(selectors.purchaseButton).click();
            cy.get(selectors.successAlert).should('be.visible');
        }
        if (dismissConfirmation) {
            cy.get(selectors.dismissAlert).click();
            cy.get(selectors.successAlert).should('not.exist');
        }
    }

    /**
     * Checks the delivery form as it is now. A key left out is not checked.
     * @param {object} [expected] - What the form should show.
     * @param {string} [expected.country] - The value of the country box.
     * @param {string[]} [expected.suggestions] - Every suggested country, in order. `[]` for none.
     * @param {boolean} [expected.termsAccepted] - Whether the terms box is ticked.
     * @param {'open' | 'closed'} [expected.termsDialog] - Whether the terms are on screen.
     * @param {string | false} [expected.confirmation] - Text the order confirmation contains, or `false` for no
     *     confirmation at all.
     * @returns {void}
     * @example
     * deliveryPage.checkDelivery({ country: 'India', termsAccepted: false, confirmation: false });
     */
    checkDelivery({ country, suggestions, termsAccepted, termsDialog, confirmation, ...unknown } = {}) {
        assertNoUnknownKeys('checkDelivery', unknown);
        if (country !== undefined) {
            cy.get(selectors.countryInput).should('have.value', country);
        }
        if (suggestions !== undefined) {
            this.#checkSuggestions(suggestions);
        }
        if (termsAccepted !== undefined) {
            cy.get(selectors.termsCheckbox).should(termsAccepted ? 'be.checked' : 'not.be.checked');
        }
        if (termsDialog === 'open') {
            cy.get(selectors.termsDialog).should('be.visible').and('contain.text', 'Terms And Conditions');
        }
        if (termsDialog === 'closed') {
            cy.get(selectors.termsDialog).should('not.exist');
        }
        if (confirmation === false) {
            cy.get(selectors.purchaseButton).should('be.visible');
            cy.get(selectors.successAlert).should('not.exist');
        } else if (confirmation !== undefined) {
            cy.get(selectors.successAlert).should('contain.text', confirmation);
        }
    }

    /**
     * Types into the country box and waits for the loading dots to come and go.
     * @param {string} query - What to type.
     * @returns {void}
     */
    #searchCountry(query) {
        cy.get(selectors.countryInput).clear();
        cy.get(selectors.countryInput).type(query);
        cy.get(selectors.loadingSpinner).should('be.visible');
        cy.get(selectors.loadingSpinner).should('not.exist');
    }

    /**
     * Picks a country by its exact name, so that a name inside a longer one cannot be picked by mistake, and verifies
     * that the list closes.
     * @param {string} country - The full country name, or `''` to empty the box.
     * @returns {void}
     */
    #configureCountry(country) {
        if (country === '') {
            cy.get(selectors.countryInput).clear();
        } else {
            // The shop starts a delayed search on every key, clearing included, and a late one reopens the list after a
            // pick. So the box is set to all but the last letter and only that one is typed, which starts one search.
            cy.get(selectors.countryInput).invoke('val', country.slice(0, -1));
            cy.get(selectors.countryInput).type(country.slice(-1));
            cy.contains(selectors.countrySuggestion, exactText(country)).click();
            cy.get(selectors.countrySuggestion).should('not.exist');
        }
        cy.get(selectors.countryInput).should('have.value', country);
    }

    /**
     * Ticks or unticks the terms box, pressing it only when it is not already as asked.
     * @param {boolean} accept - Whether the box should end up ticked.
     * @returns {void}
     */
    #configureTerms(accept) {
        cy.get(selectors.termsCheckbox).then(($checkbox) => {
            if ($checkbox.prop('checked') !== accept) {
                // The box is drawn on the label, whose middle is a link that opens the terms, so click its left edge.
                cy.get(selectors.termsLabel).click('left');
            }
        });
        cy.get(selectors.termsCheckbox).should(accept ? 'be.checked' : 'not.be.checked');
    }

    /**
     * Opens or closes the dialog with the terms.
     * @param {'open' | 'closed'} state - The state to end up in.
     * @returns {void}
     */
    #configureTermsDialog(state) {
        if (state === 'open') {
            cy.get(selectors.termsLink).click();
            cy.get(selectors.termsDialog).should('be.visible');
            return;
        }
        cy.get(selectors.termsDialog).find(selectors.termsDialogClose).click();
        cy.get(selectors.termsDialog).should('not.exist');
    }

    /**
     * Checks the list of suggested countries.
     * @param {string[]} countries - Every expected suggestion, in order.
     * @returns {void}
     */
    #checkSuggestions(countries) {
        if (countries.length === 0) {
            cy.get(selectors.countrySuggestion).should('not.exist');
            return;
        }
        cy.get(selectors.countrySuggestion).should(($links) => {
            expect(Array.from($links, (link) => link.textContent.trim())).to.deep.equal(countries);
        });
    }
}

export default new DeliveryPage();
