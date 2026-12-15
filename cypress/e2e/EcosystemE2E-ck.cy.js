// AI-generated E2E tests using ChatGPT

describe('Ecosystem End-to-End Tests', () => {

    beforeEach(() => {
        cy.viewport(1440, 1080)
    })

    // CK-E2E-1: FR-CK-05
    it('Displays the Yellow Birch forest section', () => {
        cy.visit('/ecosystem')

        cy.get('[data-cy="yellowBirchForest"]')
            .should('be.visible')
            .within(() => {
                cy.contains('h2', 'YELLOW BIRCH FOREST')
                    .should('be.visible')

                cy.contains('p', 'The Yellow Birch forest is a crucial part of the Woodland ecosystem.')
                    .should('be.visible')

                cy.contains('p', 'food and shelter')
                    .should('be.visible')
            })
    })

    // CK-E2E-2: FR-CK-06
    it('Displays the wetlands section', () => {
        cy.visit('/ecosystem')

        cy.get('[data-cy="wetlands"]')
            .should('be.visible')
            .within(() => {
                cy.contains('h2', 'WETLANDS')
                    .should('be.visible')

                cy.contains('p', 'Wetlands play a vital role in the Woodland ecosystem.')
                    .should('be.visible')

                cy.contains('p', 'purify water')
                    .should('be.visible')
            })
    })

    // CK-E2E-3: FR-CK-07
    it('Displays the correct species description', () => {
        cy.visit('/ecosystem')

        cy.get('[data-cy="searchBar"] input')
            .type('Yellow Birch')

        cy.contains('button', 'Search').click()

        cy.get('[data-cy="images"] img[alt="Yellow Birch"]')
            .should('be.visible')
            .parent()
            .click()

        cy.contains('p', 'A large tree species of birch native to northeastern North America.')
            .should('be.visible')
    })

    // CK-E2E-4: PR-CK-04
    it('Loads the Ecosystem main text in less than 3 seconds', () => {
        cy.visit('/')

        let startTime

        cy.get('a[href="/ecosystem"]')
            .filter(':visible')
            .first()
            .then(($link) => {
                $link.one('click', () => {
                    startTime = performance.now()
                })
                cy.wrap($link).click()
            })

        cy.contains('p', 'vast and diverse ecosystem filled with many different species', {
            timeout: 3000
        })
            .should('be.visible')
            .then(() => {
                const loadTime = performance.now() - startTime

                cy.log(`Load time: ${loadTime} ms`)
                expect(loadTime).to.be.lessThan(3000)
            })
    })
})

/*
ChatGPT generated these E2E tests as per the requirements. All four tests passed and no code change were required.
*/