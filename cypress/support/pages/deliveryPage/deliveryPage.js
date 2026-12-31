import selectors from './selectors.js';

/** The delivery form that places the order. */
class DeliveryPage {
    /**
     * Types a country and picks it from the suggestions.
     * @param {string} country - The full country name.
     */
    chooseCountry(country) {
        cy.get(selectors.countryInput).type(country);
        // An exact match, so that "India" cannot pick "British Indian Ocean Territory".
        const exactName = new RegExp(`^\\s*${Cypress._.escapeRegExp(country)}\\s*$`);
        cy.contains(selectors.countrySuggestion, exactName).click();
        cy.get(selectors.countryInput).should('have.value', country);
    }

    /**
     * Types a country into the delivery search box and waits for the last answer about it. The loading picture can be
     * gone before anyone sees it.
     * @param {string} country - The country name to search for.
     */
    searchCountry(country) {
        cy.intercept({ method: 'GET', resourceType: 'xhr' }).as('countries');
        cy.get(selectors.countryInput).type(country);
        cy.wait('@countries');
        cy.get(selectors.loadingSpinner).should('not.exist');
    }

    /** Checks that no delivery country suggestions are offered. */
    shouldOfferNoCountries() {
        cy.get(selectors.countrySuggestion).should('not.exist');
    }

    /** Ticks the terms and conditions box. */
    acceptTerms() {
        // The box is drawn on the label, whose middle is a link that opens the terms, so click its left edge.
        cy.get(selectors.termsLabel).click('left');
        cy.get(selectors.termsCheckbox).should('be.checked');
    }

    /** Places the order. */
    purchase() {
        cy.get(selectors.purchaseButton).click();
    }

    /**
     * Checks the message shown after an order.
     * @param {string} message - Text the success message must contain.
     */
    shouldConfirm(message) {
        cy.get(selectors.successAlert).should('contain.text', message);
    }
}

export default new DeliveryPage();
