Feature: Create a customer in the SG testing website

	Scenario: Create a customer successfully
		Given I am on the SG testing website
		When I open the customer management page
		And I choose to create a new customer
		And I enter the customer details
		And I save the customer
		Then I should see the customer in the customer list
		And I delete the customer
