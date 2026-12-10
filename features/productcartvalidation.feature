Feature: Validate All category in Ebay

  Scenario: Validate the existance of all categories in Ebay
    Given I navigate to Ebay
    When I click on all categories
    Then I capture all options available