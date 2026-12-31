import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import registrationPage from '@pages/registrationPage/registrationPage.js';
import { toOptions } from '@utils/tables.js';

/**
 * Loads the registration page.
 */
Given('I am on the registration page', () => {
    registrationPage.configureRegistration({ visit: true });
});

/**
 * Fills in, sends or closes what a two column table names, with the options of `configureRegistration`.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Option names and values.
 */
When('I fill in the registration form:', (table) => {
    registrationPage.configureRegistration(toOptions(table.rowsHash()));
});

/**
 * Checks what a two column table names, with the options of `checkRegistration`.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Option names and expected values.
 */
Then('the registration form shows:', (table) => {
    registrationPage.checkRegistration(toOptions(table.rowsHash()));
});
