import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { TEST_MS, WAIT_MS } from './helpers/waitHelpers';

const testDir = defineBddConfig({
  features: "features/**/*.feature",
  steps: ["steps/**/*.ts", "fixtures.ts"],
});

export default defineConfig({
  testDir,
  snapshotDir: 'snapshots',
  reporter: 'html',
  retries: process.env.CI ? 2 : 0,
  fullyParallel: true,
  timeout: TEST_MS,
  use: {
    actionTimeout: WAIT_MS,
    navigationTimeout: WAIT_MS,
  },
  expect: { timeout: WAIT_MS },
});
