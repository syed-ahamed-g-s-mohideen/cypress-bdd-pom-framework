import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import cartPage from '@pages/cartPage/cartPage.js';
import deliveryPage from '@pages/deliveryPage/deliveryPage.js';
import shopPage from '@pages/shopPage/shopPage.js';
import { toOptions } from '@utils/tables.js';

/**
 * Loads the shop, adds each phone of a one column table, and goes on through the cart to the delivery form.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Product names.
 */
Given('I am checking out with these phones:', (table) => {
    shopPage.configureShop({ visit: true, add: table.raw().flat(), openCart: true });
    cartPage.configureCart({ leave: 'checkout' });
});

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
