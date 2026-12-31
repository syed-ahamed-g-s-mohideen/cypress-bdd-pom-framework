import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import cartPage from '@pages/cartPage/cartPage.js';
import deliveryPage from '@pages/deliveryPage/deliveryPage.js';
import shopPage from '@pages/shopPage/shopPage.js';
import { toOptions } from '@utils/tables.js';

/**
 * Adds phones and checks out.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Product names.
 */
Given('I am checking out with these phones:', (table) => {
    shopPage.configureShop({ visit: true, add: table.raw().flat(), openCart: true });
    cartPage.configureCart({ leave: 'checkout' });
});

/**
 * Applies `configureDelivery` options.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Option rows.
 */
When('I fill in the delivery form:', (table) => {
    deliveryPage.configureDelivery(toOptions(table.rowsHash()));
});

/**
 * Applies `checkDelivery` options.
 * @param {import('@badeball/cypress-cucumber-preprocessor').DataTable} table - Expected rows.
 */
Then('the delivery form shows:', (table) => {
    deliveryPage.checkDelivery(toOptions(table.rowsHash()));
});
