// Mystery Nook on the App Store. One place for the launch state, so the buttons, the
// Smart App Banner and the structured data change together.
//
// Before launch: LIVE is false and APP_ID is empty. The page shows "Tell me when it
// opens" and no banner. On launch day: put the id in APP_ID and set LIVE to true.
export const LIVE = false;
export const APP_ID = '';

export const APP_STORE = APP_ID ? `https://apps.apple.com/app/id${APP_ID}` : '';

// The Smart App Banner that iOS Safari draws above the page. Empty until launch.
export const SMART_BANNER = LIVE && APP_ID ? `app-id=${APP_ID}` : '';

// Where to write about the app. PLACEHOLDER: replace with the real Hide My Email
// address before the page is shared. The landing page and the legal pages read it.
export const EMAIL = 'hello@example.com';
export const NOTIFY = `mailto:${EMAIL}?subject=Tell%20me%20when%20Mystery%20Nook%20opens`;
