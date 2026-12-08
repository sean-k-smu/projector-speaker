
// Author: Princewill Ilomechine (A00478406)
// Purpose: Tests the child-friendly UI toggle and Kids Mode features.
// SRS Requirement: 009

describe("Kids Mode", () => {

  beforeEach(() => {
    cy.viewport(1440, 900);
    cy.visit("http://localhost:4000");
  });

  // KM-01: Enable Kids Mode
  it("Should enable Kids Mode", () => {
    cy.contains("button", "Kids Mode").click();

    cy.get(".kids-mode").should("exist");

    cy.get('[data-cy="kids-navigation"]')
      .should("be.visible");
  });

  // KM-02: Exit Kids Mode
  it("Should exit Kids Mode", () => {
    cy.contains("button", "Kids Mode").click();

    cy.contains("button", "Exit Kids Mode").click();

    cy.get(".kids-mode").should("not.exist");

    cy.get('[data-cy="kids-navigation"]')
      .should("not.exist");
  });

  // KM-03: Verify Kids Mode homepage
  it("Should display the child-friendly homepage", () => {
    cy.contains("button", "Kids Mode").click();

    cy.get('[data-cy="kids-header"]')
      .should("be.visible");

    cy.contains("Welcome, Young Explorers!")
      .should("be.visible");

    cy.get('[data-cy="kids-adventures"]')
      .should("be.visible");

    cy.contains("Discover Our Forest")
      .should("be.visible");
  });

  // KM-04: Navigate to the Kids About page
  it("Should navigate to the Kids About page", () => {
    cy.contains("button", "Kids Mode").click();

    cy.get('[data-cy="kids-navigation"]')
      .find('a[href="/about"]')
      .filter(":visible")
      .click();

    cy.url().should("include", "/about");

    cy.get('[data-cy="kids-about"]')
      .should("be.visible");
  });

  // KM-05: Maintain Kids Mode across navigation
  it("Should maintain Kids Mode across pages", () => {
    cy.contains("button", "Kids Mode").click();

    cy.get('[data-cy="kids-navigation"]')
      .find('a[href="/ecosystem"]')
      .filter(":visible")
      .click();

    cy.get('[data-cy="kids-ecosystem"]')
      .should("be.visible");

    cy.get(".kids-mode").should("exist");

    cy.get('[data-cy="kids-navigation"]')
      .find('a[href="/gallery"]')
      .filter(":visible")
      .click();

    cy.get('[data-cy="kids-gallery"]')
      .should("be.visible");

    cy.get(".kids-mode").should("exist");
  });

// KM-06: Dark mode compatibility
it("Should support dark mode in Kids Mode", () => {
  cy.contains("button", "Kids Mode").click();

  cy.get('button[aria-label="Switch to dark mode"]')
    .filter(":visible")
    .click();

  cy.get("body").should("have.class", "dark");

  cy.get('[data-cy="kids-header"]')
    .should("be.visible");

  cy.get('button[aria-label="Switch to light mode"]')
    .filter(":visible")
    .click();

  cy.get("body").should("not.have.class", "dark");
});


// KM-07: Ecosystem search and filtering
it("Should search and filter woodland species", () => {
  cy.contains("button", "Kids Mode").click();

  cy.get('[data-cy="kids-navigation"]')
    .find('a[href="/ecosystem"]')
    .filter(":visible")
    .click();

  cy.contains("button", "Animals").click();

  cy.contains("button", "Animals")
    .should("have.attr", "aria-pressed", "true");

  cy.get('[data-cy="kids-ecosystem"]')
    .find("input")
    .type("Painted Turtle");

  cy.contains("Painted Turtle")
    .should("be.visible");

  cy.contains("Common Dandelion")
    .should("not.exist");

  cy.contains("button", "Plants").click();

  cy.contains("Painted Turtle")
    .should("not.exist");

  cy.get('[data-cy="kids-ecosystem"]')
    .find("input")
    .clear()
    .type("Common Dandelion");

  cy.contains("Common Dandelion")
    .should("be.visible");
});

// KM-08: Gallery photo viewer
it("Should open and close the Kids Gallery photo viewer", () => {
  cy.contains("button", "Kids Mode").click();

  cy.get('[data-cy="kids-navigation"]')
    .find('a[href="/gallery"]')
    .filter(":visible")
    .click();

  cy.get('[data-cy="kids-gallery-view-photo"]', {
    timeout: 10000
  })
    .first()
    .click();

  cy.get('[data-cy="kids-gallery-modal"]')
    .should("be.visible");

  cy.get('[data-cy="kids-gallery-close"]')
    .click();

  cy.get('[data-cy="kids-gallery-modal"]')
    .should("not.be.visible");
});


// KM-09: Mobile navigation
it("Should support Kids Mode mobile navigation", () => {
  cy.viewport(390, 844);

  cy.get("button")
    .filter(":visible")
    .contains("Kids Mode")
    .click();

  cy.get('button[aria-label="Open menu"]')
    .should("be.visible")
    .click();

  cy.get('[data-cy="kids-navigation"]')
    .find('a[href="/about"]')
    .filter(":visible")
    .click();

  cy.get('[data-cy="kids-about"]')
    .should("be.visible");

  cy.get('button[aria-label="Open menu"]')
    .should("be.visible");

  cy.get('button[aria-label="Open menu"]')
    .should("have.attr", "aria-expanded", "false");
});


// KM-10: Restore original interface
it("Should restore the original Gallery after exiting Kids Mode", () => {
  cy.contains("button", "Kids Mode").click();

  cy.get('[data-cy="kids-navigation"]')
    .find('a[href="/gallery"]')
    .filter(":visible")
    .click();

  cy.get('[data-cy="kids-gallery"]')
    .should("be.visible");

  cy.contains("button", "Exit Kids Mode").click();

  cy.get('[data-cy="kids-gallery"]')
    .should("not.exist");

  cy.get('[data-cy="dragDropBox"]', {
    timeout: 10000
  })
    .should("be.visible");

  cy.get(".kids-mode").should("not.exist");
});

});
