// Authors: Princewill Ilomechine (A00478406)
//          OpenAI ChatGPT
// Purpose: Tests integration between Gallery and Upload.

import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Gallery from "../gallery";
import Upload from "../Upload";
import { KidsModeProvider } from "../../context/KidsModeContext";
import { serverHost } from "../../constants";

function mountGalleryUpload(path) {
  cy.intercept("GET", `${serverHost}/api/acceptedImages`, {
    statusCode: 200,
    body: []
  }).as("getImages");

  cy.mount(
    <MemoryRouter initialEntries={[path]}>
      <KidsModeProvider>
        <Routes>
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </KidsModeProvider>
    </MemoryRouter>
  );

  cy.wait("@getImages");
  cy.get('[data-cy="dragDropBox"]').should("be.visible");
}

function selectImage() {
  cy.get('[data-cy="dragDropBox"] input').selectFile({
    contents: Cypress.Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="green"/></svg>'
    ),
    fileName: "forest.svg",
    mimeType: "image/svg+xml"
  }, { force: true });

  cy.get('img[alt="Preview"]').should("be.visible").should(($img) => {
    expect($img[0].naturalWidth).to.be.greaterThan(0);
  });
}

describe("Gallery and Upload Integration", () => {
  it("Should transfer a selected image from Gallery to Upload", () => {
    cy.intercept("POST", `${serverHost}/api/upload`, {
      statusCode: 200,
      body: { message: "Upload successful" }
    }).as("uploadImage");

    mountGalleryUpload("/gallery");
    selectImage();

    cy.get('[data-cy="upload-description"]')
      .type("A beautiful woodland photograph");
    cy.get('[data-cy="submit-upload"]').click();
    cy.wait("@uploadImage").its("response.statusCode").should("eq", 200);
    cy.get('[data-cy="upload-success"]')
      .should("be.visible").and("contain.text", "Upload Successful!");
  });

  it("Should redirect to Gallery and allow image selection", () => {
    mountGalleryUpload("/upload");
    cy.get('[data-cy="submit-upload"]').should("not.exist");
    selectImage();
    cy.get('[data-cy="submit-upload"]').should("be.enabled");
  });

  it("Should recover from a failed upload and successfully retry", () => {
    cy.intercept("POST", `${serverHost}/api/upload`, {
      statusCode: 500,
      body: { message: "Upload failed" }
    }).as("failedUpload");

    mountGalleryUpload("/gallery");
    selectImage();
    cy.get('[data-cy="upload-description"]').type("Woodland photograph");
    cy.get('[data-cy="submit-upload"]').click();
    cy.wait("@failedUpload").its("response.statusCode").should("eq", 500);

    cy.get('[data-cy="upload-success"]').should("not.exist");
    cy.get('img[alt="Preview"]').should("be.visible");
    cy.get('[data-cy="upload-description"]')
      .should("have.value", "Woodland photograph");
    cy.get('[data-cy="submit-upload"]').should("be.enabled");

    cy.intercept("POST", `${serverHost}/api/upload`, {
      statusCode: 200,
      body: { message: "Upload successful" }
    }).as("retryUpload");

    cy.get('[data-cy="submit-upload"]').click();
    cy.wait("@retryUpload").its("response.statusCode").should("eq", 200);
    cy.get('[data-cy="upload-success"]')
      .should("be.visible").and("contain.text", "Upload Successful!");
  });
});
