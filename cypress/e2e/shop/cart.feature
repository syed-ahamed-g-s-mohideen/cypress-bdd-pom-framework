Feature: Cart pricing and edits
    Shoppers can change quantities and remove items, and the cart recalculates
    row subtotals and the grand total immediately.

    @smoke @regression
    Scenario Outline: Changing a product's quantity recalculates its row total and the cart total
        Given my cart holds:
            | <product> |
        When I set the quantity of "<product>" to <quantity>
        Then the cart shows "<product>" with quantity <quantity>, price <price>, row total <total> and cart total <total>

        Examples:
            | product        | price  | quantity | total  |
            | iphone X       | 100000 | 2        | 200000 |
            | Samsung Note 8 | 85000  | 3        | 255000 |
            | Nokia Edge     | 65000  | 2        | 130000 |
            | Blackberry     | 50000  | 4        | 200000 |

        @regression
        Examples: nothing of a product
            | product  | price  | quantity | total |
            | iphone X | 100000 | 0        | 0     |

    @smoke @regression
    Scenario: Removing one phone updates the remaining items and total
        Given my cart holds:
            | iphone X       |
            | Samsung Note 8 |
            | Blackberry     |
        When I remove "Samsung Note 8" from the cart
        Then the cart totals 150000 and lists these items:
            | product    | quantity | price  | total  |
            | iphone X   | 1        | 100000 | 100000 |
            | Blackberry | 1        | 50000  | 50000  |

    @regression
    Scenario: Removing the last phone empties the cart and resets the total to zero
        Given my cart holds:
            | Blackberry |
        When I remove "Blackberry" from the cart
        Then the cart is empty

    @regression
    Scenario: Adding the same phone twice makes one row of two
        Given my cart holds:
            | Nokia Edge |
            | Nokia Edge |
        Then the cart totals 130000 and lists these items:
            | product    | quantity | price | total  |
            | Nokia Edge | 2        | 65000 | 130000 |

    # A row without a quantity should not be charged. This cart keeps charging the last one typed.
    @regression @known-defect
    Scenario: Known defect: an emptied quantity box is still charged
        Given my cart holds:
            | Samsung Note 8 |
        When I set the quantity of "Samsung Note 8" to 3
        Then the cart total is 255000
        When I empty the quantity box of "Samsung Note 8"
        Then the cart total is 255000

    # A quantity below zero should be refused. This cart multiplies it, and owes the shopper money.
    @regression @known-defect
    Scenario: Known defect: a negative quantity gives a negative total
        Given my cart holds:
            | Blackberry |
        When I set the quantity of "Blackberry" to -2
        Then the cart shows "Blackberry" with quantity -2, price 50000, row total -100000 and cart total -100000

    # A shop should keep the cart. This one loses it, and the scenario records that until it is fixed.
    @regression @known-defect
    Scenario: Known defect: the cart is lost when the shopper continues shopping
        Given my cart holds:
            | Nokia Edge |
        When I continue shopping
        Then I am back on the shop page with 0 items in the cart
