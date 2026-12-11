// Upload Component Tests

describe("Upload Component", () => {

  beforeEach(() => {
    cy.visit("/upload");
  });

  it("displays description textbox", () => {

    cy.get('[data-cy="upload-description"]')
      .should("exist");

  });

  it("displays skip button", () => {

    cy.get('[data-cy="skip-upload"]')
      .should("exist");

  });

  it("displays submit button", () => {

    cy.get('[data-cy="submit-upload"]')
      .should("exist");

  });

});