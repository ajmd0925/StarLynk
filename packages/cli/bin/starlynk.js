#!/usr/bin/env node
// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { runCli } from '../src/cli.js';

try {
  await runCli(process.argv.slice(2));
} catch (error) {
  console.error(`starlynk: ${error.message}`);
  process.exitCode = 1;
}
