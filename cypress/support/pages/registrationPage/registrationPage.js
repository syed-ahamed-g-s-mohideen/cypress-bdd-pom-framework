import { assertNoUnknownKeys } from '@utils/options.js';

import selectors from './selectors.js';

const GENDERS = ['Male', 'Female'];
const SELECTABLE_STATUSES = ['Student', 'Employed'];
const TEXT_FIELDS = { name: selectors.nameInput, email: selectors.emailInput, password: selectors.passwordInput };

/**
 * The shopper registration form on the home page.
 */
class RegistrationPage {
    /**
     * Fills in the registration form and, when asked, sends it. A key left out is left alone, `''` empties a box.
     * Each box that is written to is left again, which is when the form shows its messages.
     * @param {object} [config] - What to do.
     * @param {boolean} [config.visit] - Loads the registration page first.
     * @param {string} [config.name] - Name box.
     * @param {string} [config.email] - Email box.
     * @param {string} [config.password] - Password box.
     * @param {boolean} [config.iceCreamLover] - The ice cream checkbox.
     * @param {'Male' | 'Female'} [config.gender] - Gender list.
     * @param {'Student' | 'Employed'} [config.status] - Employment status. The third one is disabled.
     * @param {string} [config.dateOfBirth] - As YYYY-MM-DD.
     * @param {boolean} [config.submit] - Presses "Submit" and waits for the confirmation.
     * @param {boolean} [config.dismissConfirmation] - Closes the confirmation.
     * @returns {void}
     * @throws {Error} On a key that is not listed here, or a value the form cannot hold.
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
        if (iceCreamLover !== undefined) {
            cy.get(selectors.iceCreamCheckbox)[iceCreamLover ? 'check' : 'uncheck']();
            cy.get(selectors.iceCreamCheckbox).should(iceCreamLover ? 'be.checked' : 'not.be.checked');
        }
        if (gender !== undefined) {
            cy.get(selectors.genderSelect).select(gender);
        }
        if (status !== undefined) {
            cy.contains(selectors.statusOption, status).find(selectors.radioInput).check();
        }
        if (dateOfBirth !== undefined) {
            this.#configureText(selectors.dateOfBirthInput, dateOfBirth);
        }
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
     * Checks the registration form as it is now. A key left out is not checked.
     * @param {object} [expected] - What the form should show.
     * @param {string} [expected.name] - Name box.
     * @param {string} [expected.email] - Email box.
     * @param {string} [expected.password] - Password box.
     * @param {boolean} [expected.iceCreamLover] - The ice cream checkbox.
     * @param {'Male' | 'Female'} [expected.gender] - Chosen gender.
     * @param {string | false} [expected.status] - Chosen employment status, or `false` for none.
     * @param {string} [expected.dateOfBirth] - As YYYY-MM-DD.
     * @param {string} [expected.mirroredName] - The box under "Two-way Data Binding example".
     * @param {string[]} [expected.enabledStatuses] - Employment statuses that can be chosen.
     * @param {string[]} [expected.disabledStatuses] - Employment statuses that cannot.
     * @param {string[]} [expected.validationErrors] - Every message on screen, in order. `[]` for none.
     * @param {string | false} [expected.confirmation] - Text the confirmation contains, or `false` for no
     *     confirmation.
     * @returns {void}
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
        if (iceCreamLover !== undefined) {
            cy.get(selectors.iceCreamCheckbox).should(iceCreamLover ? 'be.checked' : 'not.be.checked');
        }
        if (gender !== undefined) {
            cy.get(selectors.genderSelect).should('have.value', gender);
        }
        if (status !== undefined) {
            this.#checkStatus(status);
        }
        enabledStatuses.forEach((option) => {
            cy.contains(selectors.statusOption, option).find(selectors.radioInput).should('be.enabled');
        });
        disabledStatuses.forEach((option) => {
            cy.contains(selectors.statusOption, option).find(selectors.radioInput).should('be.disabled');
        });
        if (validationErrors !== undefined) {
            this.#checkValidationErrors(validationErrors);
        }
        if (confirmation === false) {
            cy.get(selectors.successAlert).should('not.exist');
        } else if (confirmation !== undefined) {
            cy.get(selectors.successAlert).should('contain.text', confirmation);
        }
    }

    /**
     * Refuses a value the form cannot hold, before anything is typed.
     * @param {object} values - The options that only take certain values.
     * @param {string} [values.gender] - Asked gender.
     * @param {string} [values.status] - Asked employment status.
     * @param {string} [values.dateOfBirth] - Asked date of birth.
     * @returns {void}
     * @throws {Error} Naming the value refused.
     */
    #assertValidOptions({ gender, status, dateOfBirth }) {
        if (gender !== undefined && !GENDERS.includes(gender)) {
            throw new Error(`configureRegistration: "gender" must be one of ${GENDERS.join(', ')}, got "${gender}".`);
        }
        if (status !== undefined && !SELECTABLE_STATUSES.includes(status)) {
            const allowed = SELECTABLE_STATUSES.join(', ');
            throw new Error(`configureRegistration: "status" must be one of ${allowed}, got "${status}".`);
        }
        if (dateOfBirth !== undefined && dateOfBirth !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
            throw new Error(`configureRegistration: "dateOfBirth" must be YYYY-MM-DD, got "${dateOfBirth}".`);
        }
    }

    /**
     * Replaces the text of a box, leaves it, and verifies what it holds.
     * @param {string} selector - The box.
     * @param {string} value - Text to type, or `''` to leave the box empty.
     * @returns {void}
     */
    #configureText(selector, value) {
        cy.get(selector).clear();
        if (value !== '') {
            cy.get(selector).type(value);
        }
        cy.get(selector).blur();
        cy.get(selector).should('have.value', value);
    }

    /**
     * Checks which employment status is chosen.
     * @param {string | false} status - Label of the chosen option, or `false` when none should be.
     * @returns {void}
     */
    #checkStatus(status) {
        if (status === false) {
            cy.get(selectors.radioInput).filter(':checked').should('not.exist');
            return;
        }
        cy.contains(selectors.statusOption, status).find(selectors.radioInput).should('be.checked');
    }

    /**
     * Checks that exactly these validation messages are on screen.
     * @param {string[]} messages - Expected messages, in order.
     * @returns {void}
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
