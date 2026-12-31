import { replaceText } from '@utils/forms.js';
import { applyGiven, assertNoUnknownKeys, assertOneOf } from '@utils/options.js';

import selectors from './selectors.js';

const GENDERS = ['Male', 'Female'];
const SELECTABLE_STATUSES = ['Student', 'Employed'];
const TEXT_FIELDS = { name: selectors.nameInput, email: selectors.emailInput, password: selectors.passwordInput };

/**
 * The registration form.
 */
class RegistrationPage {
    /**
     * Fills in the form and sends it, as asked.
     * @param {object} [config] - Actions.
     * @param {boolean} [config.visit] - Loads the page first.
     * @param {string} [config.name] - Name box.
     * @param {string} [config.email] - Email box.
     * @param {string} [config.password] - Password box.
     * @param {boolean} [config.iceCreamLover] - Ice cream box.
     * @param {'Male' | 'Female'} [config.gender] - Gender list.
     * @param {'Student' | 'Employed'} [config.status] - Employment status.
     * @param {string} [config.dateOfBirth] - As YYYY-MM-DD.
     * @param {boolean} [config.submit] - Sends the form.
     * @param {boolean} [config.dismissConfirmation] - Closes the confirmation.
     * @example
     * registrationPage.configureRegistration({ name: 'Asha Rao', email: 'asha@example.com', submit: true });
     */
    configureRegistration({
        visit, name, email, password, iceCreamLover, gender, status, dateOfBirth, submit, dismissConfirmation,
        ...unknown
    } = {}) {
        assertNoUnknownKeys('configureRegistration', unknown);
        this.#assertValidOptions({ gender, status, dateOfBirth });

        if (visit) {
            cy.visit('');
            cy.get(selectors.submitButton).should('be.visible');
        }
        Object.entries({ name, email, password }).forEach(([field, value]) => {
            if (value !== undefined) {
                this.#configureText(TEXT_FIELDS[field], value);
            }
        });
        applyGiven([
            [iceCreamLover, (lover) => this.#configureIceCream(lover)],
            [gender, (label) => cy.get(selectors.genderSelect).select(label)],
            [status, (label) => cy.contains(selectors.statusOption, label).find(selectors.radioInput).check()],
            [dateOfBirth, (date) => this.#configureText(selectors.dateOfBirthInput, date)],
        ]);
        if (submit) {
            cy.get(selectors.submitButton).click();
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
     * @param {string} [expected.name] - Name box.
     * @param {string} [expected.email] - Email box.
     * @param {string} [expected.password] - Password box.
     * @param {boolean} [expected.iceCreamLover] - Ice cream box.
     * @param {'Male' | 'Female'} [expected.gender] - Gender list.
     * @param {string | false} [expected.status] - Chosen status, or `false` for none.
     * @param {string} [expected.dateOfBirth] - As YYYY-MM-DD.
     * @param {string} [expected.mirroredName] - Data binding box.
     * @param {string[]} [expected.enabledStatuses] - Selectable statuses.
     * @param {string[]} [expected.disabledStatuses] - Disabled statuses.
     * @param {string[]} [expected.validationErrors] - All messages, in order.
     * @param {string | false} [expected.confirmation] - Message text, or `false` for none.
     * @example
     * registrationPage.checkRegistration({ validationErrors: ['Name is required'], confirmation: false });
     */
    checkRegistration({
        name, email, password, iceCreamLover, gender, status, dateOfBirth, mirroredName, enabledStatuses = [],
        disabledStatuses = [], validationErrors, confirmation, ...unknown
    } = {}) {
        assertNoUnknownKeys('checkRegistration', unknown);
        const values = [
            [selectors.nameInput, name],
            [selectors.emailInput, email],
            [selectors.passwordInput, password],
            [selectors.dateOfBirthInput, dateOfBirth],
            [selectors.mirroredNameInput, mirroredName],
        ];
        values.filter(([, value]) => value !== undefined).forEach(([selector, value]) => {
            cy.get(selector).should('have.value', value);
        });
        applyGiven([
            [iceCreamLover, (lover) => this.#checkIceCream(lover)],
            [gender, (label) => cy.get(selectors.genderSelect).should('have.value', label)],
            [status, (label) => this.#checkStatus(label)],
        ]);
        enabledStatuses.forEach((option) => {
            cy.contains(selectors.statusOption, option).find(selectors.radioInput).should('be.enabled');
        });
        disabledStatuses.forEach((option) => {
            cy.contains(selectors.statusOption, option).find(selectors.radioInput).should('be.disabled');
        });
        applyGiven([
            [validationErrors, (messages) => this.#checkValidationErrors(messages)],
            [confirmation, (text) => this.#checkConfirmation(text)],
        ]);
    }

    /**
     * Sets the ice cream box.
     * @param {boolean} lover - Wanted state.
     */
    #configureIceCream(lover) {
        cy.get(selectors.iceCreamCheckbox)[lover ? 'check' : 'uncheck']();
        this.#checkIceCream(lover);
    }

    /**
     * Checks the ice cream box.
     * @param {boolean} lover - Expected state.
     */
    #checkIceCream(lover) {
        cy.get(selectors.iceCreamCheckbox).should(lover ? 'be.checked' : 'not.be.checked');
    }

    /**
     * Checks the confirmation.
     * @param {string | false} text - Expected text, or `false` for none.
     */
    #checkConfirmation(text) {
        if (text === false) {
            cy.get(selectors.successAlert).should('not.exist');
            return;
        }
        cy.get(selectors.successAlert).should('contain.text', text);
    }

    /**
     * Rejects values the form cannot hold.
     * @param {object} values - Restricted options.
     * @param {string} [values.gender] - Gender.
     * @param {string} [values.status] - Employment status.
     * @param {string} [values.dateOfBirth] - Birth date.
     */
    #assertValidOptions({ gender, status, dateOfBirth }) {
        assertOneOf('configureRegistration', 'gender', gender, GENDERS);
        assertOneOf('configureRegistration', 'status', status, SELECTABLE_STATUSES);
        if (dateOfBirth !== undefined && dateOfBirth !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
            throw new Error(`configureRegistration: "dateOfBirth" must be YYYY-MM-DD, got "${dateOfBirth}".`);
        }
    }

    /**
     * Types into a box and blurs it to trigger validation.
     * @param {string} selector - Box.
     * @param {string} value - Text; `''` empties.
     */
    #configureText(selector, value) {
        replaceText(() => cy.get(selector), value);
        cy.get(selector).blur();
    }

    /**
     * Checks the chosen status.
     * @param {string | false} status - Label, or `false` for none.
     */
    #checkStatus(status) {
        if (status === false) {
            cy.get(selectors.radioInput).filter(':checked').should('not.exist');
            return;
        }
        cy.contains(selectors.statusOption, status).find(selectors.radioInput).should('be.checked');
    }

    /**
     * Checks the validation messages.
     * @param {string[]} messages - Expected, in order.
     */
    #checkValidationErrors(messages) {
        if (messages.length === 0) {
            cy.get(selectors.validationAlert).should('not.exist');
            return;
        }
        cy.get(selectors.validationAlert).should(($alerts) => {
            expect(Array.from($alerts, (alert) => alert.textContent.trim())).to.deep.equal(messages);
        });
    }
}

export default new RegistrationPage();
