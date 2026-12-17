
describe('Layout e2e', () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit('/');
  });

  it('displays the shared navigation component', () => {
    cy.get('div.hidden.md\\:flex')
      .first()
      .should('be.visible');
  });

  it('displays the page content inside the layout', () => {
    cy.get('body').should('contain.text', 'Woodland Conservation Area');
  });

  it('applies the minimum screen height to the layout', () => {
    cy.get('div.min-h-screen').should('exist');
  });

  it('displays the correct page content when navigating', () => {
    cy.visit('/about');

    cy.url().should('include', '/about');

    cy.get('div.hidden.md\\:flex')
      .first()
      .should('be.visible');
  });

  it('keeps the shared layout when changing pages', () => {
    cy.visit('/about');

    cy.get('div.min-h-screen').should('exist');

    cy.visit('/contact');

    cy.get('div.min-h-screen').should('exist');
    cy.get('div.hidden.md\\:flex')
      .first()
      .should('be.visible');
  });
});
