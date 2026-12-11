// FF-002 Manual Test (Admin)
//
// The following checks were manually verified:
//
// 1. Page Displays
// 2. Pending entries display
// 3. Accepted entries display
// 4. Pending modal displays image and description
// 5. Accept button displays
// 6. Deny button displays
// 7. Accepted modal displays image and description
// 8. Remove button displays
// 9. Edit button displays
//
// FF-004 Cypress Component Tests

describe("Admin Component", () => {

   beforeEach(() => {

    cy.visit("/admin");

    cy.get('input[type="password"]')
      .type('admin');

    cy.contains('Log In')
      .click();

  });

  it("displays admin page heading", () => {

    cy.contains("Woodland Conservation Area Admin Page")
      .should("be.visible");

  });

  it("displays Pending section", () => {

    cy.contains("Pending")
      .should("be.visible");

  });

  it("displays Accepted section", () => {

    cy.contains("Accepted")
      .should("be.visible");

  });

  it("opens modal when pending image selected", () => {

    cy.get('[data-cy="pending-image"]')
      .first()
      .click();

    cy.get('[data-cy="admin-modal"]')
      .should("be.visible");

  });

  it("displays description in modal", () => {

    cy.get('[data-cy="pending-image"]')
      .first()
      .click();

    cy.get('[data-cy="admin-description"]')
      .should("be.visible");

  });

  it("displays Accept button for pending image", () => {

    cy.get('[data-cy="pending-image"]')
      .first()
      .click();

    cy.get('[data-cy="accept-btn"]')
      .should("be.visible");

  });

  it("displays Deny button for pending image", () => {

    cy.get('[data-cy="pending-image"]')
      .first()
      .click();

    cy.get('[data-cy="deny-btn"]')
      .should("be.visible");

  });

  it("displays Remove button for accepted image", () => {

    cy.get('[data-cy="accepted-image"]')
      .first()
      .click();

    cy.get('[data-cy="remove-btn"]')
      .should("be.visible");

  });

  it("displays Edit button for accepted image", () => {

    cy.get('[data-cy="accepted-image"]')
      .first()
      .click();

    cy.get('[data-cy="edit-btn"]')
      .should("be.visible");

  });

  // FR-FF-02 Validation Test
it("removes approved image", () => {

  cy.on('window:confirm', () => true);

  cy.get('[data-cy="accepted-image"]')
    .first()
    .click();

  cy.get('[data-cy="remove-btn"]')
    .click();

});

// FR-FF-03 Validation Test
it("denies pending image", () => {

  cy.get('[data-cy="pending-image"]')
    .first()
    .click();

  cy.get('[data-cy="deny-btn"]')
    .click();

});

// FR-FF-04 Validation Test
it("accepts pending image", () => {

  cy.get('[data-cy="pending-image"]')
    .first()
    .click();

  cy.get('[data-cy="accept-btn"]')
    .click();

});

});

