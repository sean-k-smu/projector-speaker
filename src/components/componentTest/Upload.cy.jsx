// Authors: Princewill Ilomechine (A00478406)
//          
// Purpose: Tests image submission and upload failure recovery.
// STPP Identifier: PI-CT-2

import React from "react";
import { MemoryRouter } from "react-router-dom";
import Upload from "../Upload";
import { serverHost } from "../../constants";

describe("PI-CT-2: Upload Component", () => {

    const mountUpload = () => {
        const file = new File(
            ['<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="green"/></svg>'],
            "forest.svg",
            { type: "image/svg+xml" }
        );

        cy.mount(
            <MemoryRouter
                initialEntries={[
                    {
                        pathname: "/upload",
                        state: {
                            file: [file],
                            position: 0
                        }
                    }
                ]}
            >
                <Upload />
            </MemoryRouter>
        );
    };

    // Successful image submission
    it("Should successfully submit an image", () => {

        cy.intercept("POST", `${serverHost}/api/upload`, {
            statusCode: 200,
            body: { message: "Upload successful" }
        }).as("uploadImage");

        mountUpload();

        cy.get('[data-cy="upload-description"]')
            .type("A beautiful woodland photograph");

        cy.get('[data-cy="submit-upload"]').click();

        cy.wait("@uploadImage")
            .its("response.statusCode")
            .should("eq", 200);

        cy.get('[data-cy="upload-success"]')
            .should("be.visible")
            .and("contain.text", "Upload Successful!");
    });

    // Failed submission and successful retry
    it("Should allow the user to retry after a failed upload", () => {

        cy.intercept("POST", `${serverHost}/api/upload`, {
            statusCode: 500,
            body: { message: "Upload failed" }
        }).as("failedUpload");

        mountUpload();

        cy.get('[data-cy="upload-description"]')
            .type("Woodland photograph");

        cy.get('[data-cy="submit-upload"]').click();

        cy.wait("@failedUpload")
            .its("response.statusCode")
            .should("eq", 500);

        cy.get('[data-cy="upload-success"]')
            .should("not.exist");

        cy.get('[data-cy="upload-description"]')
            .should("have.value", "Woodland photograph");

        cy.get('img[alt="Preview"]')
            .should("be.visible");

        cy.get('[data-cy="submit-upload"]')
            .should("be.enabled");

        cy.intercept("POST", `${serverHost}/api/upload`, {
            statusCode: 200,
            body: { message: "Upload successful" }
        }).as("retryUpload");

        cy.get('[data-cy="submit-upload"]').click();

        cy.wait("@retryUpload")
            .its("response.statusCode")
            .should("eq", 200);

        cy.get('[data-cy="upload-success"]')
            .should("be.visible")
            .and("have.text", "Upload Successful!");
    });

});