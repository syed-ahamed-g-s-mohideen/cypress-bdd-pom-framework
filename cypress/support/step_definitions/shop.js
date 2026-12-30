import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import shopPage from '@pages/shopPage/shopPage.js';

Given('I am on the shop page', () => shopPage.open());

Given('I have added {string} to the cart', (product) => {
    shopPage.open();
    shopPage.addToCart(product);
});

Given('I have added these products to the cart:', (table) => {
    shopPage.open();
    table.raw().flat().forEach((product) => shopPage.addToCart(product));
});

Given('my cart holds:', (table) => {
    shopPage.open();
    table.raw().flat().forEach((product) => shopPage.addToCart(product));
    shopPage.openCart();
});

When('I open the cart', () => shopPage.openCart());

Then('I am back on the shop page with {int} items in the cart', (count) => {
    shopPage.shouldShowCartCount(count);
});
