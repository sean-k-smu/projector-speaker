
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

 // Illustrated Kids Mode Map Tests

const progress = '[role="progressbar"][aria-label="Landmarks discovered"]';

const openAdventureMap = () => {
    cy.contains("button", "Kids Mode").click();

    cy.get('[data-cy="kids-navigation"]')
      .find('a[href="/sitemap"]')
      .filter(":visible")
      .click();

    cy.get('[data-cy="kids-sitemap"]')
      .should("be.visible");
  };

  // KM-11: Display the illustrated map
  it("Should display the illustrated woodland map", () => {
    openAdventureMap();
    cy.url().should("include", "/sitemap");

    cy.contains("Your Adventure Map!")
      .should("be.visible");

    cy.get('[data-cy="kids-interactive-map"]')
      .should("be.visible")
      .find("img")
      .should("be.visible")
      .and("have.attr", "alt",
        "Illustrated map of the Woodland Conservation Area");

    cy.get('[data-cy="kids-interactive-map"] img')
      .should(($img) => {
        expect($img[0].naturalWidth).to.be.greaterThan(0);
      });
  });

  // KM-12: Verify all six landmarks
  it("Should display all six interactive landmarks", () => {
    openAdventureMap();
    cy.get('[data-cy="kids-interactive-map"]')
      .find('button[data-cy^="kids-map-marker-"]')
      .should("have.length", 6);

    for (let id = 1; id <= 6; id++) {
      cy.get(`[data-cy="kids-map-marker-${id}"]`)
        .should("be.visible")
        .and("be.enabled")
        .and("have.attr", "aria-pressed", "false");
    }
  });

  // KM-13: Open and close landmark information
  it("Should open and close landmark information", () => {
    openAdventureMap();
    cy.get('[data-cy="kids-map-marker-1"]').click();

    cy.get('[data-cy="kids-map-poi"]')
      .should("be.visible")
      .within(() => {
        cy.contains("h2", "Water Well")
          .should("be.visible");

        cy.contains("Long ago, people collected water")
          .should("be.visible");

        cy.get('img[alt="Water Well"]')
          .should("be.visible")
          .should(($img) => {
            expect($img[0].naturalWidth).to.be.greaterThan(0);
          });

        cy.contains("button", "Listen to the Story")
          .should("be.visible");

        cy.get('button[aria-label="Close location information"]')
          .click();
      });

    cy.get('[data-cy="kids-map-poi"]')
      .should("not.exist");

    cy.get('[data-cy="kids-map-marker-1"]')
      .should("have.attr", "aria-pressed", "false");
  });

  // KM-14: Explorer progress tracking
  it("Should track landmark discovery progress", () => {
    openAdventureMap();
    cy.get(progress)
      .should("have.attr", "aria-valuenow", "0");

    cy.get('[data-cy="kids-map-marker-1"]').click();

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "1");

    cy.get('[data-cy="kids-map-marker-2"]').click();

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "2");

    cy.get('[data-cy="kids-map-marker-2"]')
      .should("have.attr", "aria-pressed", "true");
  });

  // KM-15: Prevent duplicate discoveries
  it("Should not count the same landmark twice", () => {
    openAdventureMap();
    cy.get('[data-cy="kids-map-marker-1"]').click();

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "1");

    cy.get('[data-cy="kids-map-marker-1"]').click();

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "1");
  });

  // KM-16: Complete the explorer adventure
  it("Should display a completion message after discovering all landmarks", () => {
    openAdventureMap();
    for (let id = 1; id <= 6; id++) {
      cy.get(`[data-cy="kids-map-marker-${id}"]`)
        .click();
    }

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "6")
      .and("have.attr", "aria-valuemax", "6");

    cy.contains("Congratulations, Woodland Explorer!")
      .should("be.visible");

    cy.contains("You discovered every landmark!")
      .should("be.visible");
  });

  // KM-17: Reset explorer progress
  it("Should reset the adventure and discovery progress", () => {
    openAdventureMap();
    cy.get('[data-cy="kids-map-marker-1"]').click();
    cy.get('[data-cy="kids-map-marker-2"]').click();

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "2");

    cy.get('[data-cy="kids-map-reset"]').click();

    cy.get(progress)
      .should("have.attr", "aria-valuenow", "0");

    cy.get('[data-cy="kids-map-poi"]')
      .should("not.exist");

    cy.get('[data-cy="kids-interactive-map"]')
      .find('button[data-cy^="kids-map-marker-"]')
      .each(($marker) => {
        cy.wrap($marker)
          .should("have.attr", "aria-pressed", "false")
          .and("not.contain.text", "✓");
      });
  });

  // KM-18: Restore the standard map interface
  it("Should restore the standard map after exiting Kids Mode", () => {
    openAdventureMap();
    cy.get('[data-cy="kids-interactive-map"]')
      .should("be.visible");

    cy.contains("button", "Exit Kids Mode").click();

    cy.get('[data-cy="kids-sitemap"]')
      .should("not.exist");

    cy.get('[data-cy="kids-interactive-map"]')
      .should("not.exist");

    cy.get(".kids-mode")
      .should("not.exist");

    cy.url().should("include", "/sitemap");
  });

  });

