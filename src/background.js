// background service worker for Background Changer extension
// Minimal service worker to support messaging and scripting

self.addEventListener('install', (event) => {
  console.log('Background Changer service worker installed');
});

self.addEventListener('activate', (event) => {
  console.log('Background Changer service worker activated');
});

// Listen for messages from popup/content and run scripting when requested
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !message.type) return;

  if (message.type === 'CHANGE_BACKGROUND') {
    const color = message.color || '';

    // Find active tab and inject a small script to change the page background
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tabId = tabs && tabs[0] && tabs[0].id;
      if (!tabId) {
        sendResponse({ success: false, error: 'no-active-tab' });
        return;
      }

      chrome.scripting.executeScript(
        {
          target: { tabId },
          func: (c) => { document.body.style.background = c || '' },
          args: [color]
        },
        () => {
          sendResponse({ success: true });
        }
      );
    });

    // Keep the message channel open for async sendResponse
    return true;
  }
});
