const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:4000",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },

  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
      // Component tests only: serve "public" files from cypress/fixtures/public, so
      // the Talking Trees tests have a short test recording for the Yellow Birch
      // (and none for the other trees). The real site still uses public/.
      viteConfig: async () => {
        const { default: react } = await import("@vitejs/plugin-react");
        return {
          plugins: [react()],
          publicDir: "cypress/fixtures/public",
        };
      },
    },
  },
});
