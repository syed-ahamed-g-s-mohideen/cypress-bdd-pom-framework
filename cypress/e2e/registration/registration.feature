Feature: Shopper registration
    A shopper must provide a valid name and email to register, and cannot
    select a disabled employment status.

    @smoke @regression
    Scenario: A shopper registers with valid details
        Given I am on the registration page
        When I fill in the registration form:
            | name   | Asha Rao         |
            | email  | asha@example.com |
            | gender | Female           |
            | status | Employed         |
        And I submit the registration form
        Then I see the registration confirmation "The Form has been submitted successfully!"

    @smoke @regression
    Scenario Outline: Invalid registration details show a validation error
        Given I am on the registration page
        When I enter "<value>" into the "<field>" field and leave it
        Then I see the validation error "<message>"

        Examples:
            | field | value | message                              |
            | name  |       | Name is required                     |
            | name  | A     | Name should be at least 2 characters |
            | email |       | Email is required                    |

    # The form should be refused. This site takes it.
    @smoke @regression @known-defect
    Scenario: Known defect: a form without a name and an email is accepted
        Given I am on the registration page
        When I submit the registration form
        Then I see the registration confirmation "The Form has been submitted successfully!"

    @regression
    Scenario: Disabled employment status cannot be selected
        Given I am on the registration page
        When I enter "Asha Rao" into the "name" field and leave it
        Then the "Entrepreneur" employment status is disabled
