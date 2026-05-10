import { defineContentScript } from 'wxt/utils/define-content-script';

/**
 * settings-injector.js
 * 
 * Runs in ISOLATED world (has access to chrome.storage)
 * Loads settings and injects them into DOM for MAIN world script to read
 * Uses data-attribute approach to avoid CSP violations
 */

export default defineContentScript({
  matches: ['https://www.netflix.com/*'],
  runAt: 'document_start',
  world: 'ISOLATED',
  main() {
    (async () => {
      try {
        // Load settings from chrome.storage.local (Firefox compatible)
        const settings = await new Promise((resolve) => {
          chrome.storage.local.get({ 
            overlayLanguage: 'pl',
            preferClosedCaptions: false
          }, (result) => {
            resolve(result);
          });
        });
        
        console.log('[LinguaFlix] Settings loaded from storage:', settings);
        
        // Get extension base URL for modules (ISOLATED world has chrome API access)
        const extensionBaseUrl = chrome.runtime.getURL('');
        console.log('[LinguaFlix] Extension base URL:', extensionBaseUrl);
        
        // Inject settings and extension URL into DOM as data-attributes
        const settingsEl = document.createElement('div');
        settingsEl.id = 'linguaflix-settings';
        settingsEl.dataset.settings = JSON.stringify(settings);
        settingsEl.dataset.extensionUrl = extensionBaseUrl;
        settingsEl.style.display = 'none';
        document.documentElement.appendChild(settingsEl);
        
        console.log('[LinguaFlix] Settings injected into DOM');
      } catch (err) {
        console.error('[LinguaFlix] Error:', err);
        // Inject defaults on error
        const settingsEl = document.createElement('div');
        settingsEl.id = 'linguaflix-settings';
        settingsEl.dataset.settings = JSON.stringify({ overlayLanguage: 'pl', preferClosedCaptions: false });
        settingsEl.style.display = 'none';
        document.documentElement.appendChild(settingsEl);
      }
    })();
  },
});
