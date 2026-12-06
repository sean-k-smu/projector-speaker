/**
 * Test ID: SK-CT-1
 * TreeAudioPlayer component test (manual).
 *
 * Written by Sean Kostlac.
 * Tests the audio player on its own, with tts.js stubbed so no speech plays.
 */
import React from 'react';
import TreeAudioPlayer from '../talkingTrees/TreeAudioPlayer';
import tts from '../../assets/tts';
import { getTreeAudioSrc } from '../../data/talkingTreesData';

const SRC = getTreeAudioSrc('yellow-birch');
const TRANSCRIPT = 'This is a test transcript for the yellow birch.';
const LABEL = 'Audio : Coastal Yellow Birch';

describe('TreeAudioPlayer component (manual)', () => {
  beforeEach(() => {
    cy.stub(tts, 'speak').as('speak');
    cy.stub(tts, 'stop').as('stop');
    cy.stub(tts, 'isSpeaking').returns(true);
  });

  it('shows an audio player with controls when given a recording', () => {
    cy.mount(<TreeAudioPlayer src={SRC} transcript={TRANSCRIPT} label={LABEL} />);

    cy.get('audio')
      .should('have.attr', 'controls');
    cy.get('audio')
      .should('have.attr', 'aria-label', LABEL);
    cy.contains('Listen with computer voice').should('not.exist');
  });

  it('shows the computer-voice button when there is no recording', () => {
    cy.mount(<TreeAudioPlayer src="" transcript={TRANSCRIPT} label={LABEL} />);

    cy.contains('The recording for this tree isn’t ready yet.').should('be.visible');
    cy.contains('button', 'Listen with computer voice').should('be.visible');
    cy.get('audio').should('not.exist');
  });

  it('reads the transcript aloud and can be stopped', () => {
    cy.mount(<TreeAudioPlayer src="" transcript={TRANSCRIPT} label={LABEL} />);

    cy.contains('button', 'Listen with computer voice').click();
    cy.get('@speak').should('have.been.calledOnceWith', TRANSCRIPT);

    cy.contains('button', 'Stop').click();
    cy.get('@stop').should('have.been.called');
    cy.contains('button', 'Listen with computer voice').should('be.visible');
  });
});
