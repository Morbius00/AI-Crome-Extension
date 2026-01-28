# Quick Setup Guide - Screen Capture Protection

## 🚀 5-Minute Setup

### Step 1: Build the Extension
```bash
npm run build
```
✅ Creates `dist/` folder with security features

### Step 2: Load in Chrome
1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode" (top-right)
3. Click "Load unpacked"
4. Select the `dist/` folder

### Step 3: Test Security
Open `public/test-security.html` in your browser for an interactive test page.

#### Quick Tests:
1. **Screenshot Test**
   - Click extension icon
   - Press `PrintScreen`
   - ✅ Popup should disappear for ~1 second

2. **Screen Share Test**
   - Start Zoom/Teams screen share
   - Open extension popup
   - ✅ Popup may hide or show blank

3. **Focus Test**
   - Open popup
   - Click outside
   - ✅ Content may hide on blur

## 🔧 Configuration

### Adjust Sensitivity
If popup hides too often, edit `public/popup.html` line ~45:
```javascript
// Change from 100ms to 500ms
blurTimeout = setTimeout(function() {
  document.body.classList.add('screen-capture-detected');
}, 500); // Increased delay
```

### Disable Protection (Not Recommended)
Comment out in `src/components/Popup.tsx`:
```typescript
// const detector = getScreenCaptureDetector();
// const unsubscribe = detector.subscribe(...);
```

## 📊 What to Expect

| Action | Expected Behavior |
|--------|-------------------|
| Press PrintScreen | Extension hides 1 sec |
| Screen sharing | Popup may hide |
| Click outside popup | May hide on blur |
| Open scanner overlay | Closes on screenshot |
| F12 (DevTools) | May trigger hiding |

## 🎯 Protection Coverage

✅ **Protected Against:**
- Windows screenshot shortcuts
- macOS screenshot shortcuts
- Snipping Tool
- Most screen sharing (Zoom, Teams, etc.)
- Browser-based recording
- Window capture tools

❌ **Cannot Protect Against:**
- Physical camera recordings
- Hardware capture cards
- Kernel-level recorders
- Advanced stealth recorders

## 📱 Use Cases

### Perfect For:
- ✅ Testing in controlled environment
- ✅ Preventing accidental captures
- ✅ Basic confidentiality needs
- ✅ Screen sharing meetings
- ✅ Demonstration purposes

### Not Suitable For:
- ❌ Military-grade security
- ❌ 100% guaranteed protection
- ❌ Physical security threats
- ❌ State-level adversaries

## 🐛 Troubleshooting

### Problem: Extension won't load
**Solution:** Check console for errors, rebuild with `npm run build`

### Problem: Popup always hidden
**Solution:** 
1. Check if screen sharing is active
2. Increase blur delay (see Configuration above)
3. Check browser console for errors

### Problem: Not hiding during screenshots
**Solution:**
1. Verify extension is loaded
2. Check if popup has focus
3. Some tools may bypass - this is expected

## 📚 More Information

- **Full Security Docs:** See `SECURITY_FEATURES.md`
- **Implementation Details:** See `IMPLEMENTATION_SUMMARY.md`
- **Main README:** See `README.md`
- **Interactive Test:** Open `public/test-security.html`

## ⚡ Quick Commands

```bash
# Development mode (auto-rebuild)
npm run dev

# Production build
npm run build

# Install dependencies (first time)
npm install
```

## 🔐 Security Notes

1. **This is browser-level protection** - Has inherent limitations
2. **Multiple layers** - Combines several detection methods
3. **Heuristic-based** - May have false positives/negatives
4. **Best effort** - Cannot guarantee 100% protection
5. **Transparent** - Users may notice hiding behavior

## ✅ Verification Checklist

After setup, verify:
- [ ] Extension loads without errors
- [ ] Popup opens when clicking icon
- [ ] PrintScreen causes temporary hide
- [ ] Settings can be saved
- [ ] Scanner functionality works
- [ ] No console errors
- [ ] Build warnings are normal (Tailwind CSS)

## 🎉 You're Done!

Your extension now has multi-layer screen capture protection. Test it thoroughly in your environment to understand its behavior.

**Remember:** This protects against common capture methods but isn't foolproof. Use in combination with organizational security policies.

---

**Need Help?** Check the documentation files or review console logs for debugging information.
