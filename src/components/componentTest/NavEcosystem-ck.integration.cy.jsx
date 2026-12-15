import React from 'react'
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navigation from '../Navigation'
import Ecosystem from '../Ecosystem'

// AI-generated integration test: CK-IT-1
// Generated using ChatGPT

function CurrentLocation() {
    const location = useLocation()
    return <div data-cy="current-location">{location.pathname}</div>
}

describe('Navigation and Ecosystem Integration Test', () => {
    it('Navigates to Ecosystem and searches for Yellow Birch', () => {
        cy.viewport(1440, 1080)

        const toggleDarkMode = cy.stub()

        // Mount both components together
        cy.mount(
            <MemoryRouter initialEntries={['/']}>
                <Navigation
                    toggleDarkMode={toggleDarkMode}
                    dark={false}
                />

                <CurrentLocation />

                <Routes>
                    <Route path="/" element={<h1>Homepage</h1>} />
                    <Route path="/ecosystem" element={<Ecosystem />} />
                </Routes>
            </MemoryRouter>
        )

        // Verify starting page
        cy.get('[data-cy="current-location"]').should('have.text', '/')

        // Click desktop Ecosystem navigation link
        cy.get('a[href="/ecosystem"]')
            .filter(':visible')
            .first()
            .click()

        // Verify navigation
        cy.get('[data-cy="current-location"]')
            .should('have.text', '/ecosystem')

        cy.get('[data-cy="head"]').should('be.visible')

        // Search for Yellow Birch
        cy.get('[data-cy="searchBar"] input').type('Yellow Birch')
        cy.contains('button', 'Search').click()

        // Verify search result
        cy.get('img[alt="Yellow Birch"]').should('be.visible')
    })
})

/*
I used ChatGPT to generate this integration test, and the test passed on the first attempt without making
any changes to the code. ChatGPT was useful and saved time.
*/