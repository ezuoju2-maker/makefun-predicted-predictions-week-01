// Sandbox entry point (program/v1, Node 22, stdlib only, no network, env_secrets: false).
// Publishes PREDICTED.json from the bot directory into the output directory.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const PREDICTED_FILE = 'PREDICTED.json';

// Prefer an explicit override; blank or unset values fall back to the sandbox path.
function resolveDir(override: string | undefined, fallback: string): string {
  if (override === undefined) return fallback;
  if (override.trim() === '') return fallback;
  return override;
}

function fail(message: string, err: unknown): never {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`${message}: ${detail}`);
  process.exit(1);
}

function main(): void {
  const botDir = resolveDir(process.env.MAKEFUN_BOT_DIR, '/bot');
  const outputDir = resolveDir(process.env.MAKEFUN_OUTPUT_DIR, '/output');
  const source = join(botDir, PREDICTED_FILE);
  const destination = join(outputDir, PREDICTED_FILE);

  try {
    mkdirSync(outputDir, { recursive: true });
  } catch (err) {
    fail(`Failed to create output directory ${outputDir}`, err);
  }

  try {
    copyFileSync(source, destination);
  } catch (err) {
    fail(`Failed to copy ${source |to `${destination}`, err);
  }
}

main();
