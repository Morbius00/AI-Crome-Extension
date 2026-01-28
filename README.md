# AI Scanner Assistant - Chrome Extension

A powerful Chrome extension that combines AI chat capabilities with screen text scanning (OCR), similar to Google Lens. Built with React, TypeScript, and Tailwind CSS.

## 🔒 **CONFIDENTIAL PROJECT** - Security Enabled

This extension includes advanced anti-screen-capture protection. See [SECURITY_FEATURES.md](SECURITY_FEATURES.md) for details.

## Features

- 🤖 **AI Chat Bot**: Integrated with Claude AI for intelligent conversations
- 📷 **Screen Text Scanner**: OCR functionality to extract text from any part of your screen
- 📋 **Auto Copy**: Automatically copies extracted text to clipboard
- 💬 **Chat Interface**: Clean, modern chat UI built with React and Tailwind CSS
- 🎨 **Beautiful Design**: Gradient UI with smooth animations
- 💾 **Persistent Storage**: Saves your chat history locally
- 🔐 **Screen Capture Protection**: Multi-layer security against screen recording/sharing detection

## 🛡️ Security Features

This extension includes comprehensive **AGGRESSIVE ALWAYS-ON** protection against screen capture:

### ⚡ NEW: Stealth Mode (v2.0)
- **Starts hidden by default** - Only shows when explicitly safe
- **10x per second monitoring** - Detects threats within 100ms
- **Multi-layer obfuscation** - 7 layers of protection
- **Auto-close on screenshot** - Closes popup when PrintScreen detected
- **Mouse tracking** - Hides when cursor leaves popup area

### Protection Features:
- ✅ Screenshot detection (PrintScreen, Snipping Tool, etc.)
- ✅ Screen sharing detection (Zoom, Teams, Discord, etc.)
- ✅ Window focus monitoring (hides on blur)
- ✅ Automatic UI hiding when ANY threat detected
- ✅ Keyboard shortcut interception
- ✅ Real-time threat monitoring (100ms intervals)
- ✅ CSS-level obfuscation layers
- ✅ Print protection

**For complete security documentation:**
- **Aggressive Protection Guide**: [AGGRESSIVE_PROTECTION.md](AGGRESSIVE_PROTECTION.md) ⭐ **NEW**
- **Security Features**: [SECURITY_FEATURES.md](SECURITY_FEATURES.md)
- **Implementation Details**: [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **OCR**: Tesseract.js
- **AI**: Anthropic Claude API
- **Build**: Webpack 5
- **Extension**: Chrome Manifest V3
- **Security**: Custom screen capture detection system

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Chrome browser
- Anthropic API key (get one at https://console.anthropic.com)

## Installation

### 1. Clone/Download the Project

```bash
cd chrome-ai-scanner-extension
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Build the Extension

For development (with watch mode):
```bash
npm run dev
```

For production:
```bash
npm run build
```

This will create a `dist` folder with the compiled extension.

### 4. Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `dist` folder from your project directory

## Configuration

### Setting up API Key

1. Click on the extension icon in Chrome toolbar
2. Click the ⚙️ (Settings) button
3. Enter your Anthropic API key
4. Click "Save Settings"

Your API key is stored locally and never shared.

## Usage

### AI Chat

1. Click the extension icon to open the popup
2. Type your message in the input field
3. Press Enter or click "Send"
4. Chat with Claude AI!

### Screen Text Scanner

**Method 1: From Popup**
1. Open the extension popup
2. Click the "📷 Scan Screen" button
3. The screen capture will start automatically
4. Text will be extracted and copied to clipboard
5. The extracted text appears in the input field

**Method 2: Direct Scan**
- The extension captures the visible tab
- Uses Tesseract.js for OCR
- Automatically copies text to clipboard
- Shows success notification

### Chat Management

- **Clear Chat**: Click the 🗑️ button to clear conversation history
- **Settings**: Click the ⚙️ button to access settings
- Chat history is automatically saved

## File Structure

```
chrome-ai-scanner-extension/
├── src/
│   ├── components/
│   │   ├── Popup.tsx              # Main popup component
│   │   └── ScannerOverlay.tsx     # Screen scanner overlay
│   ├── styles/
│   │   └── input.css              # Tailwind CSS styles
│   ├── index-popup.tsx            # Popup entry point
│   ├── index-scanner.tsx          # Scanner entry point
│   ├── background.ts              # Background service worker
│   ├── content.ts                 # Content script
│   └── content.css                # Content script styles
├── public/
│   ├── icons/                     # Extension icons
│   ├── popup.html                 # Popup HTML
│   └── scanner-overlay.html       # Scanner HTML
├── dist/                          # Built extension (generated)
├── manifest.json                  # Extension manifest
├── package.json                   # Dependencies
├── webpack.config.js              # Webpack configuration
├── tailwind.config.js             # Tailwind configuration
└── tsconfig.json                  # TypeScript configuration
```

## Features in Detail

### AI Chat Bot
- Uses Claude Sonnet 4 model
- Maintains conversation history
- Persistent storage across sessions
- Clean, intuitive interface
- Real-time typing indicators

### Screen Scanner (OCR)
- Uses Tesseract.js for accurate text recognition
- Captures visible tab content
- Extracts text from images and screenshots
- Automatic clipboard copying
- Visual feedback and notifications

### UI/UX
- Gradient backgrounds with Tailwind CSS
- Smooth animations and transitions
- Responsive design
- Loading states
- Success/error notifications
- Settings modal

## Permissions

The extension requires these permissions:

- `activeTab`: To capture and scan the current tab
- `storage`: To save API key and chat history
- `scripting`: To inject content scripts
- `tabs`: To interact with browser tabs
- `<all_urls>`: To work on any website

## Development

### Watch Mode
```bash
npm run dev
```

This runs Webpack in watch mode, automatically rebuilding when you make changes.

### Building Tailwind CSS
```bash
npm run build:tailwind
```

### Project Scripts
- `npm run build`: Production build
- `npm run dev`: Development build with watch
- `npm run build:tailwind`: Build Tailwind CSS

## Troubleshooting

### Extension not loading
- Make sure you've run `npm run build`
- Check that the `dist` folder exists
- Verify "Developer mode" is enabled in Chrome

### API errors
- Verify your API key is correct
- Check your Anthropic account has credits
- Ensure you have internet connection

### OCR not working
- Make sure you've granted screen capture permissions
- Tesseract.js loads on first use (may take a moment)
- Try refreshing the page and scanning again

### Styles not applying
- Run `npm run build:tailwind` to rebuild CSS
- Reload the extension in Chrome
- Hard refresh the page (Ctrl+Shift+R)

## Privacy & Security

- All data is stored locally in Chrome storage
- API key is never transmitted except to Anthropic's servers
- No data is collected or shared with third parties
- Chat history stays on your device

## Limitations

- OCR accuracy depends on text clarity and contrast
- Works best with clear, high-contrast text
- API rate limits apply based on your Anthropic plan
- Screen capture requires appropriate permissions

## 🧪 Testing Security Features

### Quick Security Test

Open `public/test-security.html` in your browser for an interactive test page, or:

1. **Test Screenshot Detection:**
   - Open the extension popup
   - Press `PrintScreen` or `Ctrl + Shift + S` (Windows)
   - Press `Cmd + Shift + 3/4/5` (macOS)
   - **Expected**: Popup disappears for ~1 second

2. **Test Screen Sharing:**
   - Start a Zoom/Teams/Discord screen share
   - Open the extension popup
   - **Expected**: Popup may hide or show blank content

3. **Test Focus Detection:**
   - Open the extension popup
   - Click outside the popup window
   - **Expected**: Content may hide when focus is lost

4. **Test Scanner Protection:**
   - Open the scanner overlay
   - Try to screenshot
   - **Expected**: Overlay closes immediately

For detailed testing procedures and configuration, see [SECURITY_FEATURES.md](SECURITY_FEATURES.md)

## Future Enhancements

- [ ] Support for multiple AI models
- [ ] Batch text extraction
- [ ] Export chat history
- [ ] Custom keyboard shortcuts
- [ ] Dark mode toggle
- [ ] Multi-language OCR support
- [ ] Image annotation tools
- [ ] Enhanced screen capture detection algorithms
- [ ] Customizable security sensitivity levels

## License

MIT License - Feel free to use and modify!

## Credits

- **React**: UI framework
- **Tailwind CSS**: Styling
- **Tesseract.js**: OCR engine
- **Anthropic Claude**: AI model
- **Webpack**: Bundler

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Chrome extension logs (chrome://extensions)
3. Check browser console for errors

## Version History

### v1.0.0 (Current)
- Initial release
- AI chat integration
- Screen text scanning
- Auto clipboard copy
- Persistent storage
- Settings management

---

Made with ❤️ using React, TypeScript, and Tailwind CSS
