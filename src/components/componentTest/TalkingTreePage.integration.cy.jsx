/**
 * Test ID: SK-IT-1
 * TalkingTreePage and TreeAudioPlayer integration test.
 *
 * Generated with Claude (Anthropic) and reviewed by Sean Kostlac.
 * Top-down integration: the real TalkingTreePage is mounted inside a router at a
 * tree's address (the router is the test driver), and it uses the real
 * TreeAudioPlayer and the real tree data. The computer voice (tts.js) is the only
 * stub, so no speech plays during the test. During component tests the site's
 * public files come from cypress/fixtures/public (see cypress.config.js), which has
 * a short test recording for the Yellow Birch and none for the other trees.
 */
import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import TalkingTreePage from '../talkingTrees/TalkingTreePage';
import tts from '../../assets/tts';
import { getTreeById } from '../../data/talkingTreesData';

const birch = getTreeById('yellow-birch'); // has a test recording
const pine = getTreeById('eastern-white-pine'); // has no recording

// Opens a tree's page the same way a QR code does: by its address.
const openTree = (treeId) =>
  cy.mount(
    <MemoryRouter initialEntries={[`/talking-trees/${treeId}`]}>
      <Routes>
        <Route path="/talking-trees/:treeId" element={<TalkingTreePage />} />
        <Route path="/talking-trees" element={<p>Tree list</p>} />
      </Routes>
    </MemoryRouter>
  );

describe('TalkingTreePage and TreeAudioPlayer integration', () => {
  beforeEach(() => {
    cy.stub(tts, 'speak').as('speak');
    cy.stub(tts, 'stop').as('stop');
    cy.stub(tts, 'isSpeaking').returns(true);
  });

  it('shows the tree page with an audio player when the recording exists', () => {
    openTree('yellow-birch');

    cy.contains('h1', birch.name.en).should('be.visible');
    cy.get('audio').should('have.attr', 'controls');
    cy.get('audio').should('have.attr', 'aria-label', `Audio: ${birch.name.en}`);
    cy.get('audio').should('have.attr', 'src').and('include', '/audio/trees/en/yellow-birch.mp3');
    cy.contains('Listen with computer voice').should('not.exist');
  });

  it('switches to the computer voice when the recording is missing', () => {
    openTree('eastern-white-pine');

    cy.contains('The recording for this tree isn’t ready yet.').should('be.visible');
    cy.contains('button', 'Listen with computer voice').click();
    cy.get('@speak').should('have.been.calledOnceWith', pine.transcript.en);
    cy.contains('button', 'Stop').click();
    cy.get('@stop').should('have.been.called');
    cy.contains('button', 'Listen with computer voice').should('be.visible');
  });

  it('shows the transcript under the player, one paragraph per section', () => {
    openTree('yellow-birch');

    const paragraphs = birch.transcript.en.split('\n\n');
    cy.contains('h2', 'Transcript')
      .parent()
      .find('p')
      .should('have.length', paragraphs.length)
      .first()
      .should('have.text', paragraphs[0]);
  });

  it('explains when a QR code points to a tree that does not exist', () => {
    openTree('not-a-real-tree');

    cy.contains('h1', 'We couldn’t find that tree').should('be.visible');
    cy.get('audio').should('not.exist');
    cy.contains('a', 'See all Talking Trees').click();
    cy.contains('Tree list').should('be.visible');
  });
});
