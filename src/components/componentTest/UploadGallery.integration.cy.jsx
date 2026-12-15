// Authors: Princewill Ilomechine (A00478406)
//          
// Purpose: Tests integration between Gallery and Upload.

import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Gallery from "../gallery";
import Upload from "../Upload";
import { KidsModeProvider } from "../../context/KidsModeContext";
import { serverHost } from "../../constants";

describe("Gallery and Upload Integration", () => {

  it("Should transfer a selected image from Gallery to Upload", () => {

    cy.intercept("GET", `${serverHost}/api/acceptedImages`, {
      statusCode: 200,
      body: []
    }).as("getImages");

    cy.intercept("POST", `${serverHost}/api/upload`, {
      statusCode: 200,
      body: { message: "Upload successful" }
    }).as("uploadImage");

    cy.mount(
      <MemoryRouter initialEntries={["/gallery"]}>
        <KidsModeProvider>
          <Routes>
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/upload" element={<Upload />} />
          </Routes>
        </KidsModeProvider>
      </MemoryRouter>
    );

    cy.wait("@getImages");

    cy.get('[data-cy="dragDropBox"]')
      .should("be.visible");

    cy.get('[data-cy="dragDropBox"] input')
      .selectFile({
        contents: Cypress.Buffer.from(
          '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="green"/></svg>'
        ),
        fileName: "forest.svg",
        mimeType: "image/svg+xml"
      }, { force: true });

    cy.get('img[alt="Preview"]')
      .should("be.visible");

    cy.get('img[alt="Preview"]').should(($img) => {
      expect($img[0].naturalWidth).to.be.greaterThan(0);
    });

    cy.get('[data-cy="upload-description"]')
      .type("A beautiful woodland photograph");

    cy.get('[data-cy="submit-upload"]').click();

    cy.wait("@uploadImage")
      .its("response.statusCode")
      .should("eq", 200);

    cy.get('[data-cy="upload-success"]')
      .should("be.visible");

  });

});