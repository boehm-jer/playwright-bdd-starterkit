/**
 * Every time value in the suite, in one place. Playwright's own waits (playwright.config.ts) and the
 * suite's own waits (`BrowserDsl.waitFor`, adapter settle logic, sign-in) all read from here.
 *
 * A time value written anywhere else is a mistake: add it here, named, with its reason. No imports,
 * so playwright.config.ts can read this without loading the suite. No environment override: the
 * limit changes by a reviewed commit, never per run. See TEST_LAYER_CONVENTIONS.md.
 */

// ── The limit ──

/**
 * How long any single wait may take. An upper bound, never a delay. A wait slower than this is a
 * defect to report, not a limit to raise until the scenario goes green.
 */
export const WAIT_MS = 4_000;

// ── Exceptions, each with its reason ──

/** The default limit for a whole scenario, which is many waits in a row. Not a single wait. */
export const TEST_MS = 30_000;
