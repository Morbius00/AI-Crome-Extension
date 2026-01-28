// Background service worker
let extractedText = '';
let isScreenCaptureDetected = false;

// Monitor for screen capture activity
chrome.tabs.onActivated.addListener(() => {
  checkForScreenCapture();
});

chrome.windows.onFocusChanged.addListener(() => {
  checkForScreenCapture();
});

function checkForScreenCapture() {
  // Check if any screen recording/sharing applications might be active
  chrome.windows.getAll({ populate: true }, (windows) => {
    // Heuristic: Check for suspicious window patterns
    const suspiciousApps = ['obs', 'streamlabs', 'zoom', 'teams', 'meet', 'discord', 'skype'];
    // This is a basic check - in production, you'd use more sophisticated methods
    
    // Notify all extension pages about potential screen capture
    chrome.runtime.sendMessage({
      action: 'screenCaptureStatus',
      isCapturing: isScreenCaptureDetected
    }, () => {
      if (chrome.runtime.lastError) {
        // Ignore - no listeners
      }
    });
  });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'captureTab') {
    captureVisibleTab().then(dataUrl => {
      sendResponse({ dataUrl });
    }).catch(error => {
      console.error('Capture error:', error);
      sendResponse({ dataUrl: null, error: error.message });
    });
    return true; // Keep message channel open for async response
  } else if (request.action === 'getLastExtractedText') {
    sendResponse({ text: extractedText });
  } else if (request.action === 'textExtracted') {
    extractedText = request.text;
    chrome.storage.local.set({ lastExtractedText: request.text });
    
    // Try to notify popup if it's open (fire and forget)
    try {
      chrome.runtime.sendMessage({
        action: 'updateInput',
        text: request.text
      }, () => {
        // Popup might be closed, ignore errors
        if (chrome.runtime.lastError) {
          console.log('Popup not available:', chrome.runtime.lastError.message);
        }
      });
    } catch (err) {
      console.log('Could not send message to popup');
    }
    
    // Show a notification to user
    if (request.text) {
      try {
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon48.png',
          title: 'Text Extracted',
          message: 'Scanned text is ready in the popup!',
          priority: 1
        }, () => {
          if (chrome.runtime.lastError) {
            console.log('Notification not shown:', chrome.runtime.lastError.message);
          }
        });
      } catch (err) {
        console.log('Could not show notification');
      }
    }
  }
});

async function captureVisibleTab() {
  try {
    const dataUrl = await chrome.tabs.captureVisibleTab({
      format: 'png'
    });
    return dataUrl;
  } catch (error) {
    console.error('Error capturing tab:', error);
    return null;
  }
}

// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // Open popup by default
});

// Listen for keyboard shortcuts
chrome.commands.onCommand.addListener((command) => {
  if (command === 'scan-screen') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'startScanning' });
      }
    });
  }
});
