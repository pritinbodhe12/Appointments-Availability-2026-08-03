import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: ['src/bdd/features/**/*.feature'],
  steps: ['src/bdd/steps/**/*.ts']
});

export default defineConfig({
  testDir,
  timeout: 120000,
  use: {
    headless: true
  }
});
