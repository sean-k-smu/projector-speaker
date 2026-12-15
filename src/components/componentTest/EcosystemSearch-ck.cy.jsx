import React from 'react'
import Ecosystem from '../Ecosystem'


describe('Ecosystem Search Test', () => {

    it('Search for Yellow Birch tree', () => {

        cy.viewport(1440, 1080)

        cy.mount(<Ecosystem />)
       cy.get('[data-cy="searchBar"] input').type('Yellow Birch')
       cy.contains('button', 'Search').click()
       cy.get('img[alt="Yellow Birch"]').should('be.visible')
       cy.get('img[alt="Yellow Birch"]').parent().click()
       cy.contains('h2', 'Yellow Birch').should('be.visible')
       cy.contains('p', 'A large tree species of birch native to northeastern North America.').should('be.visible')
       cy.get('button.bg-red-500').click()
       cy.contains('p', 'A large tree species of birch native to northeastern North America.').should('not.exist')

    })

})

