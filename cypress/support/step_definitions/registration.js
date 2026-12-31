import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import registrationPage from '@pages/registrationPage/registrationPage.js';

Given('I am on the registration page', () => registrationPage.open());

When('I fill in the registration form:', (table) => {
    registrationPage.fillForm(table.rowsHash());
});

When('I enter {string} into the {string} field and leave it', (value, field) => {
    registrationPage.enterField(field, value);
});

When('I submit the registration form', () => registrationPage.submit());

Then('I see the registration confirmation {string}', (message) => {
    registrationPage.shouldConfirm(message);
});

Then('I see no registration confirmation', () => registrationPage.shouldNotConfirm());

Then('I see the validation error {string}', (message) => {
    registrationPage.shouldShowValidationError(message);
});

Then('the {string} employment status is disabled', (status) => {
    registrationPage.shouldHaveDisabledStatus(status);
});
