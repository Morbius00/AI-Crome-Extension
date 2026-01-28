/*
 * Stealth Mode - Always-On Protection
 * Assumes the extension is always potentially being captured
 * and implements multiple obfuscation layers
 */

export class StealthMode {
  private static instance: StealthMode;
  private isActive: boolean = true;
  private checkInterval: number | null = null;
  private callbacks: Set<(shouldHide: boolean) => void> = new Set();

  private constructor() {
    this.initialize();
  }

  public static getInstance(): StealthMode {
    if (!StealthMode.instance) {
      StealthMode.instance = new StealthMode();
    }
    return StealthMode.instance;
  }

  private initialize() {
    // Monitor focus state constantly
    this.checkInterval = window.setInterval(() => {
      this.checkThreatLevel();
    }, 100); // Check every 100ms

    // Immediate event listeners
    window.addEventListener('blur', () => this.onThreatDetected());
    document.addEventListener('visibilitychange', () => this.onVisibilityChange());
    document.addEventListener('mouseleave', () => this.onMouseLeave());
    
    // Start with protection enabled
    this.notifyCallbacks(true);
  }

  private checkThreatLevel() {
    const threats = [
      !document.hasFocus(),
      document.hidden,
      document.visibilityState !== 'visible',
      !this.isWindowInForeground()
    ];

    const shouldHide = threats.some(t => t);
    
    if (shouldHide !== !this.isActive) {
      this.isActive = !shouldHide;
      this.notifyCallbacks(shouldHide);
    }
  }

  private isWindowInForeground(): boolean {
    // Check if window has focus and is visible
    return document.hasFocus() && 
           !document.hidden && 
           document.visibilityState === 'visible';
  }

  private onThreatDetected() {
    this.isActive = false;
    this.notifyCallbacks(true);
  }

  private onVisibilityChange() {
    if (document.hidden || document.visibilityState !== 'visible') {
      this.onThreatDetected();
    } else if (document.hasFocus()) {
      setTimeout(() => {
        this.isActive = true;
        this.notifyCallbacks(false);
      }, 50);
    }
  }

  private onMouseLeave() {
    // Mouse leaving might indicate user switching to share controls
    setTimeout(() => {
      if (!document.hasFocus()) {
        this.onThreatDetected();
      }
    }, 100);
  }

  public subscribe(callback: (shouldHide: boolean) => void): () => void {
    this.callbacks.add(callback);
    // Immediately call with current state
    callback(!this.isActive);
    
    return () => {
      this.callbacks.delete(callback);
    };
  }

  private notifyCallbacks(shouldHide: boolean) {
    this.callbacks.forEach(cb => cb(shouldHide));
  }

  public destroy() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
    this.callbacks.clear();
  }
}

// Export singleton getter
export function getStealthMode(): StealthMode {
  return StealthMode.getInstance();
}

// Apply CSS-level stealth protection
export function applyCSSStealthProtection() {
  const style = document.createElement('style');
  style.textContent = `
    /* Emergency stealth protection */
    body:not(:focus-within) {
      opacity: 0 !important;
      visibility: hidden !important;
    }
    
    /* Additional obfuscation */
    :root {
      --stealth-protection: active;
    }
    
    /* Hide on print */
    @media print {
      body { display: none !important; }
    }
  `;
  document.head.appendChild(style);
}
