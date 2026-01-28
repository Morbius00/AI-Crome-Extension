import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Trash2, Settings, X, Camera, Send, Eye, EyeOff } from 'lucide-react';
import '../styles/input.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

const Popup: React.FC = () => {
  const allowedModels = ['gemini-3-flash-preview', 'gemini-3-pro-preview', 'gemini-2.5-flash'] as const;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [geminiModel, setGeminiModel] = useState('gemini-3-flash-preview');
  const [showSettings, setShowSettings] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  useEffect(() => {
    // Load API key and messages from storage
    chrome.storage.local.get(['apiKey', 'geminiModel', 'chatMessages', 'lastExtractedText'], (result) => {
      if (result.apiKey) setApiKey(result.apiKey);
      if (typeof result.geminiModel === 'string' && allowedModels.includes(result.geminiModel as any)) {
        setGeminiModel(result.geminiModel);
      } else {
        setGeminiModel('gemini-3-flash-preview');
      }
      if (result.chatMessages) setMessages(result.chatMessages);
      if (typeof result.lastExtractedText === 'string' && result.lastExtractedText.trim()) {
        setInput(result.lastExtractedText.trim());
      }
    });
  }, []);

  useEffect(() => {
    // Save messages to storage
    if (messages.length > 0) {
      chrome.storage.local.set({ chatMessages: messages });
    }
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // Listen for extracted text from scanner
    const listener = (request: any) => {
      if (request.action === 'updateInput' && request.text) {
        setInput(request.text);
      }
    };
    chrome.runtime.onMessage.addListener(listener);
    return () => chrome.runtime.onMessage.removeListener(listener);
  }, []);

  const handleScanScreen = async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      if (!tab?.id) {
        throw new Error('No active tab found.');
      }

      const url = tab.url ?? '';
      const isRestricted =
        url.startsWith('chrome://') ||
        url.startsWith('edge://') ||
        url.startsWith('about:') ||
        url.startsWith('chrome-extension://') ||
        url.startsWith('https://chrome.google.com/webstore');

      if (isRestricted) {
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: 'Scanning is not available on this page. Open a normal website tab and try again.',
            timestamp: Date.now()
          }
        ]);
        return;
      }

      // Show a status message
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: '📸 Starting screen scan... Please wait.',
          timestamp: Date.now()
        }
      ]);

      // Try to send message, if it fails, inject the content script
      try {
        await new Promise<void>((resolve, reject) => {
          chrome.tabs.sendMessage(tab.id!, { action: 'startScanning' }, (response) => {
            const err = chrome.runtime.lastError;
            if (err) reject(new Error(err.message));
            else resolve();
          });
        });
      } catch (err) {
        // Content script not injected, inject it now
        console.log('Injecting content script...');
        await chrome.scripting.executeScript({
          target: { tabId: tab.id! },
          files: ['content.js']
        });
        
        // Wait a bit for script to initialize
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Try again
        await new Promise<void>((resolve, reject) => {
          chrome.tabs.sendMessage(tab.id!, { action: 'startScanning' }, (response) => {
            const err = chrome.runtime.lastError;
            if (err) reject(new Error(err.message));
            else resolve();
          });
        });
      }
    } catch (error) {
      console.error('Error scanning screen:', error);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Could not start scanning. Please try again or refresh the page.',
          timestamp: Date.now()
        }
      ]);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Call Google Gemini API
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            ...messages.map(m => ({
              role: m.role === 'user' ? 'user' : 'model',
              parts: [{ text: m.content }]
            })),
            {
              role: 'user',
              parts: [{ text: input }]
            }
          ]
        })
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        throw new Error(`API request failed (${response.status}). ${errorText}`);
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: 'assistant',
        content: data?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response text returned by model.',
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error calling API:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please check your API key in settings.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const saveApiKey = () => {
    chrome.storage.local.set({ apiKey, geminiModel }, () => {
      setShowSettings(false);
    });
  };

  const clearChat = () => {
    setMessages([]);
    chrome.storage.local.set({ chatMessages: [] });
  };

  if (showSettings) {
    return (
      <div className="w-[360px] h-[400px] bg-white p-4 border border-black overflow-hidden">
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-gray-300">
          <h2 className="text-lg font-normal text-black">Settings</h2>
          <button
            onClick={() => setShowSettings(false)}
            className="text-black hover:text-gray-600 text-xl"
          >
            ✕
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-normal text-black mb-2">
              Google Gemini API Key
            </label>
            <div className="relative">
              <input
                type={showApiKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIza..."
                className="input-field pr-10"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800 transition"
                title={showApiKey ? "Hide API key" : "Show API key"}
              >
                {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Get your API key from{' '}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline hover:text-gray-600"
              >
                Google AI Studio
              </a>
            </p>
          </div>

          <div>
            <label className="block text-sm font-normal text-black mb-2">
              Model
            </label>
            <select
              value={geminiModel}
              onChange={(e) => setGeminiModel(e.target.value)}
              className="input-field"
            >
              {allowedModels.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>
          
          <button onClick={saveApiKey} className="btn-primary w-full">
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[360px] h-[400px] bg-white flex flex-col border border-black overflow-hidden">
      {/* Header */}
      <div className="bg-slate-500 p-2 text-white border-b border-black">
        <div className="flex justify-between items-center">
          <h1 className="text-base font-normal">AI Scanner</h1>
          <div className="flex gap-3 items-center">
            <button
              onClick={clearChat}
              className="text-white hover:text-gray-400 transition"
              title="Clear"
            >
              <Trash2 size={18} />
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="text-white hover:text-gray-400 transition"
              title="Settings"
            >
              <Settings size={18} />
            </button>
            <button
              onClick={() => window.close()}
              className="text-white hover:text-gray-400 transition"
              title="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p className="text-sm">Start a conversation or scan text</p>
          </div>
        )}
        
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[90%] p-3 rounded-xl border ${
                message.role === 'user'
                  ? 'bg-slate-200 text-black border-slate-400'
                  : 'bg-white text-black border-gray-300'
              }`}
            >
              <div className={`text-sm markdown-content ${message.role === 'user' ? 'markdown-dark' : 'markdown-light'}`}>
                <ReactMarkdown 
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code: ({ node, inline, className, children, ...props }: any) => {
                      const codeString = String(children).replace(/\n$/, '');
                      const codeId = `${index}-${className || 'inline'}`;
                      
                      if (inline) {
                        return (
                          <code className={className} {...props}>
                            {children}
                          </code>
                        );
                      }
                      
                      return (
                        <div className="code-block-wrapper">
                          <div className="code-block-header">
                            <span className="code-language">
                              {className ? className.replace('language-', '') : 'code'}
                            </span>
                            <button
                              onClick={() => copyToClipboard(codeString, codeId)}
                              className="copy-code-btn"
                              title="Copy code"
                            >
                              {copiedCode === codeId ? (
                                <span>✓ Copied</span>
                              ) : (
                                <span>Copy</span>
                              )}
                            </button>
                          </div>
                          <pre className={className}>
                            <code className={className} {...props}>
                              {children}
                            </code>
                          </pre>
                        </div>
                      );
                    }
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded border border-gray-300">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-2 border-t border-gray-300 bg-white">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Type your message here..."
            className="input-field flex-1 resize-none"
            rows={1}
            disabled={isLoading}
          />
          <div className="flex flex-row gap-2 items-end">
            <button
              onClick={handleScanScreen}
              className="bg-white hover:bg-gray-100 text-black font-normal rounded border border-black transition duration-200 w-10 h-10 flex items-center justify-center"
              title="Scan Screen"
              aria-label="Scan Screen"
            >
              <Camera size={16} />
            </button>
            <button
              onClick={sendMessage}
              disabled={isLoading || !input.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed p-0 w-10 h-10 flex items-center justify-center"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;
