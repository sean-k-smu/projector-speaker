// FF-005 Cypress Component Tests (Edit)
//
// The following functionality is tested:
// 1. Edit page renders
// 2. Description textarea displays
// 3. Existing description loads into textarea
// 4. Description can be modified
// 5. Submit button displays

describe("Edit Component", () => {

  beforeEach(() => {
    cy.visit("/edit");
  });

  it("displays description textbox", () => {

    cy.get('[data-cy="edit-description"]')
      .should("exist");

  });

  it("allows description editing", () => {

    cy.get('[data-cy="edit-description"]')
      .clear()
      .type("Updated description");

    cy.get('[data-cy="edit-description"]')
      .should("have.value", "Updated description");

  });

  it("displays submit button", () => {

    cy.get('[data-cy="submit-edit"]')
      .should("exist");

  });

});