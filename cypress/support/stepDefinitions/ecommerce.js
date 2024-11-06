import { Given, When, And, Then } from '@badeball/cypress-cucumber-preprocessor'
import Shop from '../pages/shop';

const shop = new Shop();

Given('That you open an the E-Commerce page', () => {
    shop.visit();
});

When('You choose the items you want to purchase', () => {
    shop.addItem('iphone X');
    shop.addItem('Samsung Note 8');
});

Then('After chosing the items you proceed to checkout and confirm payment', () => {
    shop.proceedToCheckout();
    shop.confirmPayment();
});

Then('You select your delivery address and confirm the purchase', () => {
    shop.enterCountryDetails('India');
    shop.selectCountry('India');
    shop.checkTermsAndConditions();
    shop.purchase();
});

Then('Verify the successful purchase', () => {
    shop.success();
});