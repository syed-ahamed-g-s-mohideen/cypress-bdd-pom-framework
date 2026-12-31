import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { defineConfig } from 'cypress';

export default defineConfig({
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    video: false,
    e2e: {
        baseUrl: 'https://rahulshettyacademy.com/angularpractice/',
        specPattern: 'cypress/e2e/**/*.feature',
        supportFile: false,
        /**
         * Registers the Cucumber events and bundles each spec with esbuild.
         * @param {Cypress.PluginEvents} on - Registers an event handler.
         * @param {Cypress.PluginConfigOptions} config - The resolved configuration.
         * @returns {Promise<Cypress.PluginConfigOptions>} The configuration, as the preprocessor left it.
         */
        async setupNodeEvents(on, config) {
            // Adds the Cucumber events: tag filtering and the HTML report.
            await addCucumberPreprocessorPlugin(on, config);
            on('file:preprocessor', createBundler({
                plugins: [createEsbuildPlugin(config)],
                tsconfig: 'jsconfig.json',
            }));
            return config;
        },
    },
});
