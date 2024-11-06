Feature: End to End - E-Commerce Validation

    This is the E-Commerce verification for validating the purchase flow
    @Regression
    Scenario: E-Commerce Workflow
    Given That you open an the E-Commerce page
    When You choose the items you want to purchase
    Then After chosing the items you proceed to checkout and confirm payment
    Then You select your delivery address and confirm the purchase
    Then Verify the successful purchase