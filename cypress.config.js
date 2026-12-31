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
         * Sets up Cucumber and esbuild.
         * @param {Cypress.PluginEvents} on - Event registrar.
         * @param {Cypress.PluginConfigOptions} config - Resolved configuration.
         * @returns {Promise<Cypress.PluginConfigOptions>} Updated configuration.
         */
        async setupNodeEvents(on, config) {
            // Tag filtering and the HTML report.
            await addCucumberPreprocessorPlugin(on, config);
            on('file:preprocessor', createBundler({
                plugins: [createEsbuildPlugin(config)],
                tsconfig: 'jsconfig.json',
            }));
            return config;
        },
    },
});
