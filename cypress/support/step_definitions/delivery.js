import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import deliveryPage from '@pages/deliveryPage/deliveryPage.js';
import { toOptions } from '@utils/tables.js';

/**
 * Fills in, presses or closes what a two column table names, with the options of `configureDelivery`.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Option names and values.
 */
When('I fill in the delivery form:', (table) => {
    deliveryPage.configureDelivery(toOptions(table.rowsHash()));
});

/**
 * Checks what a two column table names, with the options of `checkDelivery`.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Option names and expected values.
 */
Then('the delivery form shows:', (table) => {
    deliveryPage.checkDelivery(toOptions(table.rowsHash()));
});
