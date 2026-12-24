import { Given, When } from '@badeball/cypress-cucumber-preprocessor';
import shopPage from '@pages/shopPage/shopPage.js';

Given('I am on the shop page', () => shopPage.open());

When('I add these products to the cart:', (table) => {
    table.raw().flat().forEach((product) => shopPage.addToCart(product));
});

When('I open the cart', () => shopPage.openCart());
