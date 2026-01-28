# Security & Anti-Screen-Capture Features

This extension includes multiple layers of protection to prevent detection during screen sharing, recording, or screenshots.

## 🔒 Security Features Implemented

### 1. **Screen Capture Detection System**
- Real-time monitoring for screen sharing/recording activity
- Automatic hiding of popup and overlay when capture is detected
- Multiple detection heuristics:
  - Document visibility changes
  - Window focus patterns
  - Media device enumeration
  - Performance metrics analysis

### 2. **Keyboard Shortcut Detection**
The extension automatically hides when these screenshot shortcuts are detected:
- **Windows/Linux:**
  - `PrintScreen` - Screenshot entire screen
  - `Ctrl + Shift + S` - Windows Snipping Tool
  - `F11` / `F12` - Developer tools (which can capture)

- **macOS:**
  - `Cmd + Shift + 3` - Screenshot entire screen
  - `Cmd + Shift + 4` - Screenshot selection
  - `Cmd + Shift + 5` - Screenshot/recording panel

**Behavior:** Extension UI becomes invisible for 1 second when these keys are pressed.

### 3. **Window Focus Detection**
- Popup automatically hides when window loses focus
- Prevents capture during screen sharing sessions
- Scanner overlay closes immediately on blur
- 100-200ms delay to avoid false positives

### 4. **CSS-Level Protection**
```css
/* Multiple protection layers */
- User selection disabled (prevents easy text copying during capture)
- Opacity transitions for smooth hiding
- Visibility toggling
- Pointer events disabled when hidden
```

### 5. **HTML Meta Tags**
```html
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex, nofollow">
```
These prevent search engine indexing and referrer tracking.

### 6. **React Component State Management**
- `isHidden` state in Popup and ScannerOverlay components
- Real-time subscription to screen capture detector
- Automatic cleanup on component unmount

### 7. **Background Script Monitoring**
- Service worker monitors tab and window changes
- Broadcasts screen capture status to all extension pages
- Coordinated hiding across multiple extension contexts

## 🎯 How It Works

### Detection Flow
```
User shares screen → Multiple detectors triggered → isHidden state set to true
                  → UI becomes invisible → Screen capture sees blank/hidden content
```

### Component Architecture
```
┌─────────────────────────────────────┐
│ screenCaptureDetection.ts           │
│ (Singleton Detector)                │
└────────────────┬────────────────────┘
                 │ publishes events
                 ├──────────┬──────────┐
                 ▼          ▼          ▼
         ┌───────────┐ ┌────────┐ ┌──────────┐
         │ Popup.tsx │ │Scanner │ │Background│
         └───────────┘ └────────┘ └──────────┘
         Hides UI      Closes      Monitors
```

## 🛡️ Protection Layers

1. **Instant Response (0-10ms)**
   - Keyboard event interception
   - Immediate opacity change

2. **Real-time Monitoring (100-500ms)**
   - Focus detection
   - Visibility changes
   - Periodic checks

3. **Heuristic Analysis (500ms+)**
   - Window pattern analysis
   - Performance monitoring
   - Media device checks

## 🧪 Testing the Protection

### Test Scenario 1: Screenshot
1. Open the extension popup
2. Press `PrintScreen` or `Ctrl + Shift + S`
3. **Expected:** Popup disappears for 1 second

### Test Scenario 2: Screen Sharing
1. Start a screen share (Zoom, Teams, Discord, etc.)
2. Open the extension popup
3. **Expected:** Popup may hide or show blank content

### Test Scenario 3: Window Blur
1. Open the extension popup
2. Click outside the popup window
3. **Expected:** Content may hide based on blur detection

### Test Scenario 4: Scanner Overlay
1. Activate the screen scanner
2. Try to take a screenshot
3. **Expected:** Overlay closes immediately

## ⚙️ Configuration

### Adjust Sensitivity
Edit `src/utils/screenCaptureDetection.ts`:

```typescript
// Change monitoring interval (default: 500ms)
this.checkInterval = window.setInterval(() => {
  this.performChecks();
}, 500); // Increase for less CPU usage, decrease for faster detection

// Add custom security keys
const securityKeys = ['PrintScreen', 'F12', 'F11', 'YourCustomKey'];
```

### Disable Specific Protection
In `src/components/Popup.tsx`:

```typescript
// Comment out to disable screen capture detection
// const detector = getScreenCaptureDetector();
// const unsubscribe = detector.subscribe((isCapturing) => {
//   setIsHidden(isCapturing);
// });
```

## 🚨 Limitations & Disclaimers

### Known Limitations:
1. **Cannot detect all recording software** - Some advanced screen recorders may bypass detection
2. **Browser API limitations** - Chrome extensions cannot detect all system-level recordings
3. **Physical cameras** - Cannot prevent someone from recording the screen with a camera
4. **Operating system tools** - Some OS-level tools may not trigger detection

### What It DOES Protect Against:
✅ Standard screenshot shortcuts  
✅ Screen sharing in common apps (Zoom, Teams, etc.)  
✅ Window focus-based captures  
✅ Browser-based recording tools  

### What It CANNOT Protect Against:
❌ Physical camera recordings  
❌ Advanced kernel-level screen recorders  
❌ Dedicated hardware capture devices  
❌ Remote desktop viewing (sometimes)  

## 🔧 Troubleshooting

### Issue: Popup keeps hiding unexpectedly
**Solution:** Adjust the blur detection delay in `popup.html`:
```javascript
// Increase delay from 100ms to 500ms
blurTimeout = setTimeout(function() {
  document.body.classList.add('screen-capture-detected');
}, 500); // Changed from 100
```

### Issue: Not hiding during screen share
**Solution:** The detection is heuristic-based. Some sharing methods may not trigger it. This is a limitation of browser extension capabilities.

### Issue: Keyboard shortcuts not working
**Solution:** Make sure the extension has focus. Some shortcuts only work when the extension popup is the active element.

## 📝 Best Practices

1. **Test thoroughly** - Try different screen capture tools to understand behavior
2. **User awareness** - Inform users that this is a security measure
3. **Regular updates** - Keep detection methods updated as new tools emerge
4. **Layered approach** - Don't rely on one method; multiple layers increase protection

## 🔐 Additional Security Recommendations

1. **Use in controlled environments** - Most effective in environments where you control the software
2. **Combine with policies** - Technical measures + organizational policies = stronger security
3. **Educate users** - Train users on the importance of not circumventing protections
4. **Monitor usage** - Consider logging when detection triggers (privacy considerations apply)

## 📚 Technical References

- [Screen Capture API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Capture_API)
- [Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)
- [Chrome Extension Security](https://developer.chrome.com/docs/extensions/mv3/security/)

---

**Last Updated:** January 28, 2026  
**Version:** 1.0.0  
**Security Level:** Medium-High (Browser Extension Limitations Apply)
