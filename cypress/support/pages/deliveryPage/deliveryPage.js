import { applyGiven, assertNoUnknownKeys, assertOneOf } from '@utils/options.js';
import { exactText } from '@utils/text.js';

import selectors from './selectors.js';

const TERMS_DIALOG_STATES = ['open', 'closed'];

/**
 * The delivery form.
 */
class DeliveryPage {
    /**
     * Applies the given settings to the form, in the order listed.
     * @param {object} [config] - Actions.
     * @param {string} [config.search] - Typed without picking.
     * @param {string} [config.country] - Full name to pick; `''` empties.
     * @param {boolean} [config.acceptTerms] - Terms box state.
     * @param {'open' | 'closed'} [config.termsDialog] - Opens or closes the terms.
     * @param {boolean} [config.purchase] - Places the order.
     * @param {boolean} [config.dismissConfirmation] - Closes the confirmation.
     * @example
     * deliveryPage.configureDelivery({ country: 'India', acceptTerms: true, purchase: true });
     */
    configureDelivery({ search, country, acceptTerms, termsDialog, purchase, dismissConfirmation, ...unknown } = {}) {
        assertNoUnknownKeys('configureDelivery', unknown);
        assertOneOf('configureDelivery', 'termsDialog', termsDialog, TERMS_DIALOG_STATES);
        applyGiven([
            [search, (query) => this.#searchCountry(query)],
            [country, (name) => this.#configureCountry(name)],
            [acceptTerms, (accept) => this.#configureTerms(accept)],
            [termsDialog, (state) => this.#configureTermsDialog(state)],
        ]);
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
     * Checks the given values.
     * @param {object} [expected] - Expected values.
     * @param {string} [expected.country] - Country box.
     * @param {string[]} [expected.suggestions] - All suggestions, in order.
     * @param {boolean} [expected.termsAccepted] - Terms box.
     * @param {'open' | 'closed'} [expected.termsDialog] - Terms visibility.
     * @param {string | false} [expected.confirmation] - Message text, or `false` for none.
     * @example
     * deliveryPage.checkDelivery({ country: 'India', termsAccepted: false, confirmation: false });
     */
    checkDelivery({ country, suggestions, termsAccepted, termsDialog, confirmation, ...unknown } = {}) {
        assertNoUnknownKeys('checkDelivery', unknown);
        assertOneOf('checkDelivery', 'termsDialog', termsDialog, TERMS_DIALOG_STATES);
        applyGiven([
            [country, (name) => cy.get(selectors.countryInput).should('have.value', name)],
            [suggestions, (countries) => this.#checkSuggestions(countries)],
            [termsAccepted, (accepted) => {
                cy.get(selectors.termsCheckbox).should(accepted ? 'be.checked' : 'not.be.checked');
            }],
            [termsDialog, (state) => this.#checkTermsDialog(state)],
            [confirmation, (text) => this.#checkConfirmation(text)],
        ]);
    }

    /**
     * Checks the terms dialog.
     * @param {'open' | 'closed'} state - Expected state.
     */
    #checkTermsDialog(state) {
        switch (state) {
            case 'open':
                cy.get(selectors.termsDialog).should('be.visible').and('contain.text', 'Terms And Conditions');
                break;
            case 'closed':
                cy.get(selectors.termsDialog).should('not.exist');
                break;
            default:
                break;
        }
    }

    /**
     * Checks the order confirmation.
     * @param {string | false} text - Expected text, or `false` for none.
     */
    #checkConfirmation(text) {
        if (text === false) {
            cy.get(selectors.purchaseButton).should('be.visible');
            cy.get(selectors.successAlert).should('not.exist');
            return;
        }
        cy.get(selectors.successAlert).should('contain.text', text);
    }

    /**
     * Types a query and waits out the search.
     * @param {string} query - Search text.
     */
    #searchCountry(query) {
        cy.get(selectors.countryInput).clear();
        cy.get(selectors.countryInput).type(query);
        cy.get(selectors.loadingSpinner).should('be.visible');
        cy.get(selectors.loadingSpinner).should('not.exist');
    }

    /**
     * Picks a country by exact name.
     * @param {string} country - Full name; `''` empties.
     */
    #configureCountry(country) {
        if (country === '') {
            cy.get(selectors.countryInput).clear();
        } else {
            // Each key starts a delayed search that can reopen the list, so type only the last letter.
            cy.get(selectors.countryInput).invoke('val', country.slice(0, -1));
            cy.get(selectors.countryInput).type(country.slice(-1));
            cy.contains(selectors.countrySuggestion, exactText(country)).click();
            cy.get(selectors.countrySuggestion).should('not.exist');
        }
        cy.get(selectors.countryInput).should('have.value', country);
    }

    /**
     * Sets the terms box.
     * @param {boolean} accept - Wanted state.
     */
    #configureTerms(accept) {
        cy.get(selectors.termsCheckbox).then(($checkbox) => {
            if ($checkbox.prop('checked') !== accept) {
                // The label's middle is the terms link, so click its left edge.
                cy.get(selectors.termsLabel).click('left');
            }
        });
        cy.get(selectors.termsCheckbox).should(accept ? 'be.checked' : 'not.be.checked');
    }

    /**
     * Opens or closes the terms.
     * @param {'open' | 'closed'} state - Wanted state.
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
     * Checks the suggestions.
     * @param {string[]} countries - Expected, in order.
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
