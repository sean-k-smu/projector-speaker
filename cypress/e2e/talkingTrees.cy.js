/// <reference types="cypress" />
/**
 * Test IDs: SK-E2E-1 to SK-E2E-4 (requirements FR-SK-06 to FR-SK-09)
 * Talking Trees end-to-end tests.
 *
 * Generated with Claude (Anthropic) and reviewed by Sean Kostlac.
 * Run against the whole site: start the site on port 4000 first
 * (npm run dev, or npm run build then npx vite preview --port 4000).
 * The recording is supplied with cy.intercept, so the tests do not depend on
 * which real recordings have been added yet.
 */

const AUDIO = '**/audio/trees/en/yellow-birch.mp3';
// The trees in src/data/talkingTreesData.js. Update this list when a tree is added.
const TREE_IDS = ['yellow-birch', 'eastern-white-pine', 'balsam-fir'];

describe('FR-SK-06 Talking Trees play control', () => {
  it('starts playing the recording within 3 seconds of pressing play', () => {
    cy.intercept('GET', AUDIO, { fixture: 'tree-test.mp3,null', headers: { 'content-type': 'audio/mpeg' } });
    cy.visit('/talking-trees/yellow-birch');

    cy.get('audio').should('have.attr', 'controls');
    cy.get('audio').then(($audio) => {
      const audio = $audio[0];
      audio.muted = true; // muted so the browser allows playback in the test runner
      audio.play();
    });
    cy.get('audio', { timeout: 3000 }).should(($audio) => {
      expect($audio[0].paused, 'paused').to.equal(false);
      expect($audio[0].currentTime, 'seconds played').to.be.greaterThan(0);
    });
  });
});

describe('FR-SK-07 Computer voice fallback', () => {
  it('offers the computer voice within 3 seconds when the recording cannot load', () => {
    cy.intercept('GET', AUDIO, { statusCode: 404, body: '' });
    cy.visit('/talking-trees/yellow-birch');

    cy.contains('button', 'Listen with computer voice', { timeout: 3000 }).should('be.visible');
  });
});

describe('FR-SK-08 Talking Trees list links', () => {
  it('lists exactly one link for each tree ID', () => {
    cy.visit('/talking-trees');

    cy.get('a[href^="/talking-trees/"]').should('have.length', TREE_IDS.length);
    TREE_IDS.forEach((id) => {
      cy.get(`a[href="/talking-trees/${id}"]`).should('have.length', 1);
    });
  });
});

describe('FR-SK-09 Unknown tree message', () => {
  it('shows the not-found message within 3 seconds for an unknown tree ID', () => {
    cy.visit('/talking-trees/not-a-real-tree');

    cy.contains('h1', 'We couldn’t find that tree', { timeout: 3000 }).should('be.visible');
  });
});
