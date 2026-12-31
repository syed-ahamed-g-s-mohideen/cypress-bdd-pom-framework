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
 * Applies `configureRegistration` options.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Option rows.
 */
When('I fill in the registration form:', (table) => {
    registrationPage.configureRegistration(toOptions(table.rowsHash()));
});

/**
 * Applies `checkRegistration` options.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Expected rows.
 */
Then('the registration form shows:', (table) => {
    registrationPage.checkRegistration(toOptions(table.rowsHash()));
});
