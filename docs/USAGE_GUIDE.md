# Usage Examples & Features Guide

## 🎯 Main Features

### 1. AI Chat Interface

The extension provides a beautiful chat interface where you can:

- **Ask questions**: Get instant answers from Claude AI
- **Continue conversations**: Chat history is saved automatically
- **Clear chat**: Start fresh anytime with the trash button
- **Manage settings**: Configure your API key easily

**Interface Elements:**
```
┌─────────────────────────────────────┐
│  AI Scanner Assistant          🗑️ ⚙️ │
├─────────────────────────────────────┤
│                                     │
│  [Chat Messages Area]               │
│                                     │
│  User: Hello!                       │
│  Assistant: Hi! How can I help?     │
│                                     │
├─────────────────────────────────────┤
│  [📷 Scan Screen]                   │
│  [Type message...] [Send]           │
└─────────────────────────────────────┘
```

### 2. Screen Text Scanner (OCR)

Extract text from anywhere on your screen:

**How it works:**
1. Click "📷 Scan Screen" button
2. Extension captures the visible tab
3. Tesseract.js extracts all text
4. Text is copied to clipboard automatically
5. Text appears in the input field

**Perfect for:**
- Screenshots with text
- Images containing text
- PDFs displayed in browser
- Web pages with complex layouts
- Scanned documents
- Infographics with text

### 3. Auto-Copy Feature

Every scanned text is automatically:
- ✅ Copied to your clipboard
- ✅ Inserted into the chat input
- ✅ Ready to be sent as a prompt

**Workflow Example:**
```
Scan Screen → Text Extracted → Auto Copied → Use as Prompt → Get AI Response
```

## 💡 Use Case Examples

### Example 1: Translate Text from Images

1. Open a webpage with foreign language text
2. Click "📷 Scan Screen"
3. Text is extracted and copied
4. Type: "Translate this to English:"
5. Paste (Ctrl+V) or it's already in the input
6. Get instant translation

### Example 2: Summarize Articles

1. Open a long article
2. Click "📷 Scan Screen" to extract text
3. Ask: "Summarize this article in 3 bullet points"
4. Get concise summary from AI

### Example 3: Analyze Data

1. Screenshot a chart or data table
2. Scan the screen to extract numbers/text
3. Ask: "What insights can you provide about this data?"
4. Get detailed analysis

### Example 4: Code Explanation

1. View code on GitHub or Stack Overflow
2. Scan the screen to extract code
3. Ask: "Explain what this code does"
4. Get line-by-line explanation

### Example 5: Research Assistant

1. Read research papers or documentation
2. Scan specific sections
3. Ask questions about the content
4. Get detailed explanations

## 🎨 UI Features

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Success**: Green (#10b981)
- **Error**: Red (#ef4444)

### Animations
- Smooth fade-ins for messages
- Loading spinner during AI processing
- Slide-in notifications
- Bounce animation for typing indicator

### Responsive Design
- Fixed width (384px) for consistency
- Scrollable message area
- Auto-scroll to latest message
- Proper text wrapping

## ⚙️ Settings Panel

Access via the ⚙️ button:

```
┌─────────────────────────────────────┐
│  Settings                        ✕  │
├─────────────────────────────────────┤
│                                     │
│  Anthropic API Key                  │
│  [••••••••••••••••••••]             │
│                                     │
│  Get your API key from              │
│  console.anthropic.com              │
│                                     │
│  [Save Settings]                    │
│                                     │
└─────────────────────────────────────┘
```

## 🔔 Notifications

The extension shows helpful notifications:

- ✅ **Success**: "Text copied to clipboard!"
- ⚠️ **Warning**: "Please add API key in settings"
- ❌ **Error**: "Error extracting text"
- ⏳ **Loading**: "Extracting text from screen..."

## 🎯 Best Practices

### For Best OCR Results:
1. Use high-contrast text (dark on light or vice versa)
2. Ensure text is clearly visible
3. Avoid very small fonts
4. Give Tesseract a moment to process

### For Best AI Responses:
1. Be specific in your questions
2. Provide context when needed
3. Use the scanned text as a base
4. Ask follow-up questions

### For Chat Management:
1. Clear chat when switching topics
2. Save important responses elsewhere
3. Review chat history before clearing

## 🚀 Keyboard Shortcuts

- **Enter**: Send message
- **Ctrl+V**: Paste scanned text (auto-copied)
- **Ctrl+Shift+R**: Reload extension (after changes)

## 📊 Performance Tips

- **OCR Processing**: Takes 2-5 seconds depending on image size
- **AI Response**: Usually 1-3 seconds
- **Chat History**: Stores last 50 messages
- **Memory Usage**: Lightweight (<50MB)

## 🔐 Privacy & Security

- ✅ All data stored locally
- ✅ API key encrypted in Chrome storage
- ✅ No third-party data sharing
- ✅ No analytics or tracking
- ✅ HTTPS only for API calls

## 🆘 Common Issues & Solutions

**Issue**: Text not extracted correctly
- Solution: Ensure good contrast and clear text

**Issue**: AI not responding
- Solution: Check API key and internet connection

**Issue**: Extension not loading
- Solution: Rebuild with `npm run build` and reload

**Issue**: Scan button not working
- Solution: Grant screen capture permission when prompted

---

## 🎓 Advanced Tips

### Chain Commands
Scan text → Ask to summarize → Ask to translate → Ask for action items

### Context Building
Keep related questions in same chat session for context

### Multi-Step Analysis
1. Scan
2. Summarize
3. Analyze
4. Get recommendations

### Efficient Workflows
Use keyboard shortcuts and auto-copy for speed

---

**Enjoy using AI Scanner Assistant! 🎉**
