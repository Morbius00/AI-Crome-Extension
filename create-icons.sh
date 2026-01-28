#!/bin/bash

# Create a simple icon using ImageMagick or a placeholder
# For now, we'll create placeholder SVG icons

cat > /home/claude/chrome-ai-scanner-extension/public/icons/icon.svg << 'EOF'
<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="24" fill="url(#grad)"/>
  <text x="64" y="75" font-size="60" text-anchor="middle" fill="white" font-family="Arial">AI</text>
  <circle cx="90" cy="40" r="8" fill="white"/>
</svg>
EOF

echo "Icon created"
