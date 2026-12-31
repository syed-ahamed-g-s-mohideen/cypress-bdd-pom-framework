Feature: Buying phones from the shop
    A shopper adds phones to the cart, checks out and has them delivered.

    @smoke
    Scenario: The cart shows quantities, prices and the total for the added phones
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
        Then the cart totals 185000 and lists these items:
            | product        | quantity | price  | total  |
            | iphone X       | 1        | 100000 | 100000 |
            | Samsung Note 8 | 1        | 85000  | 85000  |

    @smoke @regression
    Scenario: The shopper orders the phones for delivery
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
        When I check out
        And I fill in the delivery form:
            | country     | India |
            | acceptTerms | yes   |
            | purchase    | yes   |
        Then the delivery form shows:
            | confirmation | Thank you! Your order will be delivered in next few weeks |

    # The order should wait for the terms. This shop takes it without them.
    @smoke @regression @known-defect
    Scenario: Known defect: an order is taken without accepting the terms
        Given my cart holds:
            | iphone X |
        When I check out
        And I fill in the delivery form:
            | country  | India |
            | purchase | yes   |
        Then the delivery form shows:
            | confirmation | Thank you! Your order will be delivered in next few weeks |

    @smoke @regression
    Scenario: An unsupported delivery country is not offered
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
        When I check out
        And I fill in the delivery form:
            | search | Atlantis |
        Then the delivery form shows:
            | suggestions |  |

    @regression
    Scenario: Part of a name suggests every country that contains it
        Given my cart holds:
            | iphone X |
        When I check out
        And I fill in the delivery form:
            | search | IND |
        Then the delivery form shows:
            | suggestions | India, Indonesia |

    @regression
    Scenario: Picking a suggestion fills the box and closes the list
        Given my cart holds:
            | Nokia Edge |
        When I check out
        And I fill in the delivery form:
            | country | Indonesia |
        Then the delivery form shows:
            | country      | Indonesia |
            | suggestions  |           |
            | confirmation | none      |

    # Reading is not agreeing. Here the link to the terms also ticks the box.
    @regression @known-defect
    Scenario: Known defect: opening the terms accepts them
        Given my cart holds:
            | Blackberry |
        When I check out
        Then the delivery form shows:
            | termsAccepted | no |
        When I fill in the delivery form:
            | termsDialog | open |
        Then the delivery form shows:
            | termsDialog | open |
        When I fill in the delivery form:
            | termsDialog | closed |
        Then the delivery form shows:
            | termsDialog   | closed |
            | termsAccepted | yes    |

    @regression
    Scenario: The terms can be accepted and then withdrawn
        Given my cart holds:
            | Blackberry |
        When I check out
        And I fill in the delivery form:
            | acceptTerms | yes |
        Then the delivery form shows:
            | termsAccepted | yes |
        When I fill in the delivery form:
            | acceptTerms | no |
        Then the delivery form shows:
            | termsAccepted | no   |
            | confirmation  | none |

    # Ordered phones should leave the cart. This shop keeps them there.
    @regression @known-defect
    Scenario: Known defect: the ordered phones stay in the cart
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
        When I check out
        And I fill in the delivery form:
            | country     | India |
            | acceptTerms | yes   |
            | purchase    | yes   |
        Then the cart button counts 2 items
        When I fill in the delivery form:
            | dismissConfirmation | yes |
        Then the delivery form shows:
            | confirmation | none |
        And the cart button counts 2 items

    # An order needs somewhere to go. This shop takes it without a country.
    @regression @known-defect
    Scenario: Known defect: an order is taken without a delivery country
        Given my cart holds:
            | iphone X |
        When I check out
        And I fill in the delivery form:
            | acceptTerms | yes |
            | purchase    | yes |
        Then the delivery form shows:
            | confirmation | Thank you! Your order will be delivered in next few weeks |

    # There is nothing to deliver. This shop takes the order anyway.
    @regression @known-defect
    Scenario: Known defect: an order is taken for an empty cart
        Given I am on the shop page
        When I open the cart
        And I check out
        And I fill in the delivery form:
            | purchase | yes |
        Then the delivery form shows:
            | confirmation | Thank you! Your order will be delivered in next few weeks |
