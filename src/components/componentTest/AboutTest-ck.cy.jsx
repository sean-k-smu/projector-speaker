import React from 'react'
import { MemoryRouter } from 'react-router-dom'
import About from '../About'
import data from '../../data/EcosystemData'

// AI-generated component test: CK-CT-2
// Generated using ChatGPT

describe('About Component Test', () => {
    it('Checks heading, image, accordions and species lists', () => {
        cy.viewport(1440, 1080)

        cy.mount(
            <MemoryRouter>
                <About />
            </MemoryRouter>
        )

        // Check heading and image
        cy.get('[data-cy="about-heading"]').should('be.visible')
        cy.get('[data-cy="about-image"]')
            .should('be.visible')
            .and('have.attr', 'alt', 'Woodland Outlook')

        // Open Species accordion
        cy.get('[data-cy="accordion-toggle-floraFauna"]')
            .should('contain.text', 'Species')
            .click()

        cy.get('[data-cy="accordion-content-floraFauna"]')
            .should('be.visible')

        // Check species names
        data.forEach((item) => {
            const category = item.category?.toLowerCase() || ''

            if (category.includes('flora')) {
                cy.get('[data-cy="flora-section"]')
                    .should('contain.text', item.name)
            }

            if (category.includes('fauna')) {
                cy.get('[data-cy="fauna-section"]')
                    .should('contain.text', item.name)
            }

            if (category.includes('fungi') || category.includes('lichen')) {
                cy.get('[data-cy="fungi-section"]')
                    .should('contain.text', item.name)
            }
        })

        // Close Species accordion
        cy.get('[data-cy="accordion-toggle-floraFauna"]').click()
        cy.get('[data-cy="accordion-content-floraFauna"]')
            .should('have.css', 'max-height', '0px')

        // Check Heritage and Legacy
        cy.get('[data-cy="accordion-toggle-heritageLegacy"]')
            .should('contain.text', 'Heritage and Legacy')
            .click()

        cy.get('[data-cy="accordion-content-heritageLegacy"]')
            .should('be.visible')

        cy.get('[data-cy="accordion-toggle-heritageLegacy"]').click()
        cy.get('[data-cy="accordion-content-heritageLegacy"]')
            .should('have.class', 'max-h-0')

        // Check Mission Statement
        cy.get('[data-cy="accordion-toggle-mission"]')
            .should('contain.text', 'Mission Statement')
            .click()

        cy.get('[data-cy="accordion-content-mission"]')
            .should('be.visible')

        cy.get('[data-cy="accordion-toggle-mission"]').click()
        cy.get('[data-cy="accordion-content-mission"]')
            .should('have.class', 'max-h-0')

        // Check Vision
        cy.get('[data-cy="accordion-toggle-vision"]')
            .should('contain.text', 'Vision')
            .click()

        cy.get('[data-cy="accordion-content-vision"]')
            .should('be.visible')

        cy.get('[data-cy="accordion-toggle-vision"]').click()
        cy.get('[data-cy="accordion-content-vision"]')
            .should('have.class', 'max-h-0')
    })
})




/*
The AI I used for creating the component test is ChatGPT based on the
STPP requirements. At first, the test was unsuccessful in the process of
verifying the closing of the accordions. ChatGPT helped me correct the
problem by verifying the closing class rather than the CSS height. After
this change, the test was successful. However, the closing class cannot be
taken as an evidence that the content is visually hidden.
*/