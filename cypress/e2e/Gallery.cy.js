// FF-001 Manual Test (Gallery)
// The following checks were manually verified during development:
//
// 1. Page Displays
// 2. Clicking an image opens a modal window
// 3. Modal window contains image
// 4. Modal window contains description
// 5. Clicking upload prompts local file selection
// 6. Uploading a file navigates to Upload.jsx
//
// FF-003 Cypress Component Tests begin below

describe("Gallery Component", () => {

  beforeEach(() => {
    cy.visit("/gallery");
  });

  // FF-003 #1
  it("renders successfully", () => {
    cy.get("body").should("exist");
  });

  // FF-003 #2
  it("displays gallery heading", () => {
    cy.contains("Enchanting Forest Gallery")
      .should("be.visible");
  });

  // FF-003 #3
  it("displays drag and drop upload area", () => {
    cy.get('[data-cy="dragDropBox"]')
      .should("exist")
      .should("be.visible");
  });

  // FF-003 #4
  it("displays upload instructions", () => {
    cy.contains("Drag & drop images here, or click to upload")
      .should("be.visible");
  });

  // FF-003 #5
  it("displays text to speech button", () => {
    cy.get("button")
      .first()
      .should("exist");
  });

  // FF-003 #8
  it("displays gallery images", () => {
    cy.get('[data-cy="gallery-image"]')
      .should("have.length.at.least", 1);
  });

  // FF-003 #9
  it("opens image modal when image selected", () => {
    cy.get('[data-cy="gallery-image"]')
      .first()
      .click();

    cy.get('[data-cy="image-modal"]')
      .should("be.visible");
  });

  // FF-003 #10
  it("displays image description inside modal", () => {
    cy.get('[data-cy="gallery-image"]')
      .first()
      .click();

    cy.get('[data-cy="description-text"]')
      .should("be.visible");
  });

  // FF-003 #11
  it("closes modal when close button clicked", () => {
    cy.get('[data-cy="gallery-image"]')
      .first()
      .click();

    cy.get('[data-cy="modal-close"]')
      .click();

    cy.get('[data-cy="image-modal"]')
      .should("not.exist");
  });

});