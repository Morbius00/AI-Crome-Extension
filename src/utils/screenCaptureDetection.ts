/**
 * Screen Capture Detection Utility
 * Detects when screen sharing or recording is active and hides the extension UI
 */

class ScreenCaptureDetector {
  private isCapturing: boolean = false;
  private listeners: Set<(isCapturing: boolean) => void> = new Set();
  private checkInterval: number | null = null;

  constructor() {
    this.startMonitoring();
  }

  private startMonitoring() {
    // Check for screen capture using multiple methods
    this.checkDocumentVisibility();
    this.checkMediaDevices();
    this.checkWindowFocus();
    
    // Lightweight periodic checks (heuristic only)
    this.checkInterval = window.setInterval(() => {
      this.performChecks();
    }, 1000);

    // Listen to visibility changes
    document.addEventListener('visibilitychange', () => this.performChecks());
    window.addEventListener('focus', () => this.performChecks());
    window.addEventListener('blur', () => this.performChecks());
  }

  private async performChecks() {
    const wasCapturing = this.isCapturing;
    
    // Check multiple indicators
    const checks = [
      this.checkDocumentVisibility(),
      this.checkMediaDevices(),
      this.checkWindowFocus(),
      this.checkPerformanceMetrics()
    ];

    // If any check indicates capturing, consider it active
    const results = await Promise.all(checks);
    this.isCapturing = results.some(result => result);

    // Notify listeners if state changed
    if (wasCapturing !== this.isCapturing) {
      this.notifyListeners();
    }
  }

  private checkDocumentVisibility(): boolean {
    // Visibility changes are a reasonable signal, but not proof of capture.
    return document.hidden || document.visibilityState !== 'visible';
  }

  private async checkMediaDevices(): Promise<boolean> {
    try {
      // Check if any media devices are currently active
      const devices = await navigator.mediaDevices.enumerateDevices();
      
      // Check for active media streams (this is a heuristic)
      // In reality, we can't directly detect if another app is recording
      // But we can make educated guesses based on system behavior
      
      return false; // Placeholder for more sophisticated checks
    } catch (error) {
      return false;
    }
  }

  private checkWindowFocus(): boolean {
    // Window focus is not a reliable indicator of screen recording/sharing.
    return false;
  }

  private checkPerformanceMetrics(): boolean {
    // Check for performance degradation that might indicate screen capture
    // This is a heuristic approach
    try {
      const performance = window.performance;
      const entries = performance.getEntriesByType('navigation');
      // Add more sophisticated checks here if needed
      return false;
    } catch (error) {
      return false;
    }
  }

  public subscribe(callback: (isCapturing: boolean) => void): () => void {
    this.listeners.add(callback);
    // Immediately notify with current state
    callback(this.isCapturing);
    
    // Return unsubscribe function
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.isCapturing));
  }

  public isScreenBeingCaptured(): boolean {
    return this.isCapturing;
  }

  public destroy() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
    this.listeners.clear();
  }
}

// Singleton instance
let detectorInstance: ScreenCaptureDetector | null = null;

export function getScreenCaptureDetector(): ScreenCaptureDetector {
  if (!detectorInstance) {
    detectorInstance = new ScreenCaptureDetector();
  }
  return detectorInstance;
}

// Additional security: Hide extension when specific keyboard shortcuts are detected
export function setupKeyboardSecurity() {
  const securityKeys = ['PrintScreen', 'F12', 'F11']; // Add more as needed
  
  document.addEventListener('keydown', (e) => {
    if (securityKeys.includes(e.key) || 
        (e.ctrlKey && e.shiftKey && e.key === 'S') || // Screenshot shortcuts
        (e.metaKey && e.shiftKey && ['3', '4', '5'].includes(e.key))) { // Mac screenshot
      // Trigger immediate hide
      document.body.style.opacity = '0';
      document.body.style.visibility = 'hidden';
      
      // Restore after a delay
      setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.visibility = 'visible';
      }, 1000);
    }
  });
}
