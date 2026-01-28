#!/bin/bash

echo "🔨 Building AI Scanner Assistant Chrome Extension..."
echo ""

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf dist/
mkdir -p dist/

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build with webpack
echo "⚙️  Building with Webpack..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build completed successfully!"
    echo ""
    echo "📁 Extension files are in: ./dist/"
    echo ""
    echo "🚀 Next steps:"
    echo "  1. Open Chrome and go to: chrome://extensions/"
    echo "  2. Enable 'Developer mode' (toggle in top-right)"
    echo "  3. Click 'Load unpacked'"
    echo "  4. Select the 'dist' folder"
    echo ""
    echo "🔑 Don't forget to add your Anthropic API key in Settings!"
else
    echo ""
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
