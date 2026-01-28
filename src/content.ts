import { createWorker } from 'tesseract.js';

// Content script for injecting scanner overlay
let scannerIframe: HTMLIFrameElement | null = null;

// Ensure message listener is set up only once
if (!window.__AI_SCANNER_INITIALIZED__) {
  window.__AI_SCANNER_INITIALIZED__ = true;
  
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'startScanning') {
      startScreenScanning();
      sendResponse({ status: 'started' });
    } else if (request.action === 'injectScanner') {
      injectScannerOverlay();
      sendResponse({ status: 'injected' });
    } else if (request.action === 'scanComplete' && request.text) {
      console.log('Scanned text:', request.text);
    }
    return true;
  });
}

async function startScreenScanning() {
  try {
    showLoadingIndicator();
    // Capture visible tab
    chrome.runtime.sendMessage({ action: 'captureTab' }, (response) => {
      if (response && response.dataUrl) {
        extractTextFromImage(response.dataUrl);
      } else {
        hideLoadingIndicator();
        showNotification('Failed to capture screen', 'error');
      }
    });
  } catch (error) {
    console.error('Error starting scan:', error);
    hideLoadingIndicator();
    showNotification('Error starting scan', 'error');
  }
}

declare global {
  interface Window {
    __AI_SCANNER_INITIALIZED__?: boolean;
  }
}

function injectScannerOverlay() {
  if (scannerIframe) {
    scannerIframe.remove();
  }

  scannerIframe = document.createElement('iframe');
  scannerIframe.src = chrome.runtime.getURL('scanner-overlay.html');
  scannerIframe.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
    z-index: 999999;
  `;
  
  document.body.appendChild(scannerIframe);
}

async function extractTextFromImage(dataUrl: string) {
  showLoadingIndicator();
  try {
    const worker = await createWorker('eng');
    const { data: { text } } = await worker.recognize(dataUrl);
    await worker.terminate();

    const trimmed = text.trim();
    hideLoadingIndicator();

    // Copy to clipboard (best-effort; can fail on some pages)
    try {
      await navigator.clipboard.writeText(trimmed);
      showNotification('Text copied to clipboard.', 'success');
    } catch {
      showNotification('Text extracted (clipboard not available).', 'success');
    }

    chrome.runtime.sendMessage({
      action: 'textExtracted',
      text: trimmed
    });
  } catch (error) {
    console.error('Error extracting text:', error);
    hideLoadingIndicator();
    showNotification('Error extracting text', 'error');
  }
}

function showLoadingIndicator() {
  const loader = document.createElement('div');
  loader.id = 'ai-scanner-loader';
  loader.innerHTML = `
    <div style="
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: white;
      padding: 24px;
      border-radius: 8px;
      border: 1px solid #000;
      z-index: 999998;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    ">
      <div style="
        width: 48px;
        height: 48px;
        border: 3px solid #e5e7eb;
        border-top-color: #000;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      "></div>
      <p style="
        color: #000;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 16px;
        font-weight: 400;
        margin: 0;
      ">Extracting text from screen...</p>
    </div>
    <style>
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    </style>
  `;
  document.body.appendChild(loader);
}

function hideLoadingIndicator() {
  const loader = document.getElementById('ai-scanner-loader');
  if (loader) {
    loader.remove();
  }
}

function showNotification(message: string, type: 'success' | 'error') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    z-index: 999999;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
    font-weight: 500;
    animation: slideIn 0.3s ease-out;
  `;
  notification.textContent = message;
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideIn 0.3s ease-out reverse';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}
