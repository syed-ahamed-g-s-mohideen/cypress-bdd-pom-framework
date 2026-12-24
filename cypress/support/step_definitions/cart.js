import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import cartPage from '@pages/cartPage/cartPage.js';

Then('the cart lists these products:', (table) => cartPage.shouldList(table.raw().flat()));

When('I check out', () => cartPage.checkout());
