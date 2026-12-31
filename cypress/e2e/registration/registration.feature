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
        Then the registration form shows:
            | name             | Asha Rao         |
            | email            | asha@example.com |
            | gender           | Female           |
            | status           | Employed         |
            | validationErrors |                  |
            | confirmation     | none             |
        When I fill in the registration form:
            | submit | yes |
        Then the registration form shows:
            | confirmation | The Form has been submitted successfully! |

    @regression
    Scenario: A new form is empty
        Given I am on the registration page
        Then the registration form shows:
            | name             |      |
            | email            |      |
            | password         |      |
            | iceCreamLover    | no   |
            | gender           | Male |
            | status           | none |
            | dateOfBirth      |      |
            | validationErrors |      |
            | confirmation     | none |

    @regression
    Scenario: Every control keeps what was entered, and the confirmation can be closed
        Given I am on the registration page
        When I fill in the registration form:
            | name          | Asha Rao         |
            | email         | asha@example.com |
            | password      | practice-only    |
            | iceCreamLover | yes              |
            | gender        | Female           |
            | status        | Student          |
            | dateOfBirth   | 1996-02-29       |
        Then the registration form shows:
            | name          | Asha Rao         |
            | mirroredName  | Asha Rao         |
            | email         | asha@example.com |
            | password      | practice-only    |
            | iceCreamLover | yes              |
            | gender        | Female           |
            | status        | Student          |
            | dateOfBirth   | 1996-02-29       |
        When I fill in the registration form:
            | submit | yes |
        Then the registration form shows:
            | confirmation | The Form has been submitted successfully! |
        When I fill in the registration form:
            | dismissConfirmation | yes |
        Then the registration form shows:
            | confirmation | none |

    @smoke @regression
    Scenario Outline: Invalid registration details show a validation error
        Given I am on the registration page
        When I fill in the registration form:
            | <field> | <value> |
        Then the registration form shows:
            | validationErrors | <message> |

        Examples:
            | field | value | message                              |
            | name  |       | Name is required                     |
            | name  | A     | Name should be at least 2 characters |
            | email |       | Email is required                    |

    @regression
    Scenario: A corrected field loses its error
        Given I am on the registration page
        When I fill in the registration form:
            | name | A |
        Then the registration form shows:
            | validationErrors | Name should be at least 2 characters |
        When I fill in the registration form:
            | name | Al |
        Then the registration form shows:
            | validationErrors |  |

    # The form should be refused. This site takes it.
    @smoke @regression @known-defect
    Scenario: Known defect: a form without a name and an email is accepted
        Given I am on the registration page
        When I fill in the registration form:
            | submit | yes |
        Then the registration form shows:
            | confirmation | The Form has been submitted successfully! |

    # An address without an @ cannot receive mail. This site takes it.
    @regression @known-defect
    Scenario: Known defect: a badly formed email is accepted
        Given I am on the registration page
        When I fill in the registration form:
            | name  | Asha Rao     |
            | email | not-an-email |
        Then the registration form shows:
            | validationErrors |  |
        When I fill in the registration form:
            | submit | yes |
        Then the registration form shows:
            | confirmation | The Form has been submitted successfully! |

    @regression
    Scenario: Disabled employment status cannot be selected
        Given I am on the registration page
        When I fill in the registration form:
            | name | Asha Rao |
        Then the registration form shows:
            | disabledStatuses | Entrepreneur      |
            | enabledStatuses  | Student, Employed |
