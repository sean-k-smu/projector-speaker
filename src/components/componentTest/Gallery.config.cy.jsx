import React from "react";
import { MemoryRouter } from "react-router-dom";
import Gallery from "../gallery";
import { KidsModeProvider } from "../../context/KidsModeContext";
import { serverHost } from "../../constants";
describe("PI-CT-1: Gallery Configuration", () => {

});
it("Should use the configured backend URL", () => {

  expect(serverHost).to.be.a("string").and.not.be.empty;

  cy.intercept("GET", `${serverHost}/api/acceptedImages`, {
    statusCode: 200,
    body: []
  }).as("getImages");

  cy.mount(
    <MemoryRouter>
      <KidsModeProvider>
        <Gallery />
      </KidsModeProvider>
    </MemoryRouter>
  );

  cy.wait("@getImages").then(({ request }) => {
    expect(request.url).to.equal(
      `${serverHost}/api/acceptedImages`
    );
  });

  cy.get('[data-cy="dragDropBox"]')
    .should("be.visible");

});

it("Should display no images when the gallery is empty", () => {

  cy.intercept("GET", `${serverHost}/api/acceptedImages`, {
    statusCode: 200,
    body: []
  }).as("getImages");

  cy.mount(
    <MemoryRouter>
      <KidsModeProvider>
        <Gallery />
      </KidsModeProvider>
    </MemoryRouter>
  );

  cy.wait("@getImages");
  cy.wait("@getImages");

  cy.get('[data-cy="dragDropBox"]')
    .should("be.visible");

  cy.get('[data-cy="gallery-image"]')
    .should("not.exist");

});

it("Should render images using the configured backend URL", () => {

  cy.intercept("GET", `${serverHost}/api/acceptedImages`, {
    statusCode: 200,
    body: ["forest.jpg", "woodland.jpg"]
  }).as("getImages");

  cy.intercept("GET", `${serverHost}/api/accepted/*`, {
    statusCode: 200,
    headers: { "content-type": "image/svg+xml" },
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="green"/></svg>'
  });

  cy.mount(
    <MemoryRouter>
      <KidsModeProvider>
        <Gallery />
      </KidsModeProvider>
    </MemoryRouter>
  );

  cy.wait("@getImages");
  cy.wait("@getImages");

  cy.get('[data-cy="gallery-image"]')
    .should("have.length", 2);

  cy.get('[data-cy="gallery-image"]')
    .eq(0)
    .should("have.attr", "src",
      `${serverHost}/api/accepted/forest.jpg`);

  cy.get('[data-cy="gallery-image"]')
    .eq(1)
    .should("have.attr", "src",
      `${serverHost}/api/accepted/woodland.jpg`);

  cy.get('[data-cy="gallery-image"]').each(($img) => {
    cy.wrap($img).should(($image) => {
      expect($image[0].naturalWidth).to.be.greaterThan(0);
    });
  });

});

