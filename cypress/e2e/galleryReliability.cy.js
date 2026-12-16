// Authors: Princewill Ilomechine (A00478406)
//          OpenAI ChatGPT
// Purpose: Tests Gallery and Upload reliability.

describe("Gallery Reliability", () => {

  const selectImage = () => {
    cy.get('[data-cy="dragDropBox"] input')
      .selectFile({
        contents: Cypress.Buffer.from(
          '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="green"/></svg>'
        ),
        fileName: "forest.svg",
        mimeType: "image/svg+xml"
      }, { force: true });

    cy.url().should("include", "/upload");
  };

  beforeEach(() => {
    cy.viewport(1440, 900);

    cy.intercept("GET", "**/api/acceptedImages", {
      statusCode: 200,
      body: []
    }).as("getImages");

    cy.visit("/gallery");

    cy.get('[data-cy="dragDropBox"]')
      .should("be.visible");
  });

  // PI-E2E-1: Successful image submission
  it("Should successfully submit an image", () => {

    cy.intercept("POST", "**/api/upload", {
      statusCode: 200,
      body: { message: "Upload successful" }
    }).as("uploadImage");

    selectImage();

    cy.get('[data-cy="upload-description"]')
      .type("A beautiful woodland photograph");

    cy.get('[data-cy="submit-upload"]').click();

    cy.wait("@uploadImage")
      .its("response.statusCode")
      .should("eq", 200);

    cy.get('[data-cy="upload-success"]')
      .should("be.visible");

    cy.contains(
      "p",
      /^Your image has been submitted for administrative review\.$/
    ).should("be.visible");

  });

  // PI-E2E-2: Selected image preview
  it("Should display a preview of the selected image", () => {

    selectImage();

    cy.get('img[alt="Preview"]')
      .should("be.visible")
      .and("have.attr", "src")
      .and("match", /^blob:/);

    cy.get('img[alt="Preview"]').should(($img) => {
      expect($img[0].naturalWidth)
        .to.be.greaterThan(0);
    });

    cy.get('[data-cy="upload-description"]')
      .should("be.visible");

    cy.get('[data-cy="submit-upload"]')
      .should("be.enabled");

  });

  // PI-E2E-3: Failed submission and retry
  it("Should recover from a failed image submission", () => {

    cy.intercept("POST", "**/api/upload", {
      statusCode: 500,
      body: { message: "Upload failed" }
    }).as("failedUpload");

    selectImage();

    cy.get('[data-cy="upload-description"]')
      .type("Woodland photograph");

    cy.get('[data-cy="submit-upload"]').click();

    cy.wait("@failedUpload")
      .its("response.statusCode")
      .should("eq", 500);

    cy.get('[data-cy="upload-success"]')
      .should("not.exist");

    cy.get('[data-cy="upload-description"]')
      .should("have.value", "Woodland photograph");

    cy.get('img[alt="Preview"]')
      .should("be.visible");

    cy.get('[data-cy="submit-upload"]')
      .should("be.enabled");

    cy.intercept("POST", "**/api/upload", {
      statusCode: 200,
      body: { message: "Upload successful" }
    }).as("retryUpload");

    cy.get('[data-cy="submit-upload"]').click();

    cy.wait("@retryUpload")
      .its("response.statusCode")
      .should("eq", 200);

    cy.get('[data-cy="upload-success"]')
      .should("be.visible")
      .and("have.text", "Upload Successful!");

  });

  // PI-E2E-4: Redirection without selected image
  it("Should redirect to Gallery when no image is selected", () => {

    cy.visit("/upload");

    cy.url().should("include", "/gallery");

    cy.get('[data-cy="dragDropBox"]')
      .should("be.visible");

    cy.get('img[alt="Preview"]')
      .should("not.exist");

    cy.get('[data-cy="submit-upload"]')
      .should("not.exist");

  });

});