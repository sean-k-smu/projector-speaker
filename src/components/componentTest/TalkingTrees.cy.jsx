/**
 * Test ID: SK-CT-2
 * TalkingTrees component test (AI-generated).
 *
 * Generated with Claude (Anthropic) and reviewed by Sean Kostlac.
 * Checks the Talking Trees list page (/talking-trees) on its own, without the
 * rest of the site: the heading and instructions, one link per tree, the link
 * addresses the QR codes use, and alt text on every tree photo.
 */
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import TalkingTrees from '../talkingTrees/TalkingTrees';
import talkingTrees from '../../data/talkingTreesData';

// The list page uses <Link>, which needs a router around it.
const mountList = () =>
  cy.mount(
    <MemoryRouter>
      <TalkingTrees />
    </MemoryRouter>
  );

describe('TalkingTrees component (AI-generated)', () => {
  beforeEach(() => {
    mountList();
  });

  it('shows the page heading and how to use the QR codes', () => {
    cy.contains('h1', 'Talking Trees').should('be.visible');
    cy.contains('p', 'QR code').should('be.visible');
  });

  it('shows one link for every tree in the data file', () => {
    cy.get('a[href^="/talking-trees/"]').should('have.length', talkingTrees.length);
  });

  it('links each tree to its own page, the address its QR code opens', () => {
    talkingTrees.forEach((tree) => {
      cy.get(`a[href="/talking-trees/${tree.id}"]`)
        .should('have.length', 1)
        .and('contain.text', tree.name.en);
    });
  });

  it('gives every tree photo a description for screen readers', () => {
    cy.get('a[href^="/talking-trees/"] img').each(($img) => {
      expect($img.attr('alt'), 'alt text').to.be.a('string').and.not.be.empty;
    });
  });
});
