
describe('Navigation e2e', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('/');
  });

  it('displays the desktop navigation menu', () => {
    cy.get('div.hidden.md\\:flex')
      .should('exist')
      .and('be.visible');
  });

  it('contains the main navigation links', () => {
    const links = [
      'About',
      'Site Map',
      'Gallery',
      'Ecosystem',
      'Natural Burial',
      'eCommerce',
      'Contact'
    ];

    links.forEach((link) => {
      cy.get('div.hidden.md\\:flex a')
        .contains(link)
        .should('be.visible');
    });
  });

  it('navigates to the About page', () => {
    cy.get('a[href="/about"]:visible').first().click();
    cy.url().should('include', '/about');
  });

it('navigates to the Gallery page', () => {
  cy.intercept('GET', '**/api/acceptedImages', {
    statusCode: 200,
    body: []
  }).as('acceptedImages');

  cy.get('a[href="/gallery"]:visible').first().click();

  cy.url().should('include', '/gallery');
  cy.wait('@acceptedImages');
});

  it('highlights the currently active page', () => {
    cy.visit('/about');

    cy.get('a[href="/about"]:visible')
      .first()
      .should('have.class', 'bg-yellow-400');
  });
});
