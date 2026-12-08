import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';
const browserPath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(existsSync('/opt/google/chrome/chrome')?'/opt/google/chrome/chrome':undefined);
export default defineConfig({
  testDir: './tests', timeout: 120000, workers: 1, reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:5173', launchOptions: { executablePath: browserPath, args: ['--no-sandbox'] }, permissions: ['clipboard-read', 'clipboard-write'] },
  webServer: { command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort', url: 'http://127.0.0.1:5173', reuseExistingServer: true, timeout: 30000 }
});
