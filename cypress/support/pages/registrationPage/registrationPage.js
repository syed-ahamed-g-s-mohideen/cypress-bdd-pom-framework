import selectors from './selectors.js';

/** The shopper registration form on the home page. */
class RegistrationPage {
    /** Opens the registration page. */
    open() {
        cy.visit('');
    }

    /**
     * Fills in the registration fields provided as key-value pairs.
     * @param {Record<string, string>} details - Field names mapped to values.
     */
    fillForm(details) {
        if (details.name !== undefined) {
            this.enterField('name', details.name);
        }
        if (details.email !== undefined) {
            this.enterField('email', details.email);
        }
        if (details.gender !== undefined) {
            cy.get(selectors.genderSelect).select(details.gender);
        }
        if (details.status !== undefined) {
            cy.contains(selectors.statusOption, details.status).find(selectors.radioInput).check();
        }
    }

    /**
     * Types a value into a text field (or clears it when empty) and blurs the input.
     * @param {string} field - Either "name" or "email".
     * @param {string} value - Value to enter, or empty string to leave blank.
     */
    enterField(field, value) {
        const selector = field === 'email' ? selectors.emailInput : selectors.nameInput;
        cy.get(selector).clear();
        if (value) {
            cy.get(selector).type(value);
        }
        cy.get(selector).blur();
    }

    /** Submits the registration form. */
    submit() {
        cy.get(selectors.submitButton).click();
    }

    /**
     * Checks that the confirmation alert contains the expected message.
     * @param {string} message - Expected confirmation text.
     */
    shouldConfirm(message) {
        cy.get(selectors.successAlert).should('contain.text', message);
    }

    /** Checks that the form was not accepted. */
    shouldNotConfirm() {
        cy.get(selectors.submitButton).should('be.visible');
        cy.get(selectors.successAlert).should('not.exist');
    }

    /**
     * Checks that a validation error alert shows the expected message.
     * @param {string} message - Expected validation message.
     */
    shouldShowValidationError(message) {
        cy.contains(selectors.validationAlert, message).should('be.visible');
    }

    /**
     * Checks that an employment status radio option is disabled.
     * @param {string} status - Visible label prefix for the status option.
     */
    shouldHaveDisabledStatus(status) {
        cy.contains(selectors.statusOption, status).find(selectors.radioInput).should('be.disabled');
    }
}

export default new RegistrationPage();
