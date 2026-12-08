// Run checks against the Vite instance that is already listening on port 5173.
import base from './playwright.config.js';
export default { ...base, webServer: undefined, timeout: 180000 };
