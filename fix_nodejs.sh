#!/bin/bash
# Fix Node.js version in WSL

echo "Current versions:"
node --version
npm --version

echo ""
echo "Setting up Node.js v20..."

# Try using nvm if available
if command -v nvm &> /dev/null; then
  nvm install 20
  nvm use 20
  nvm alias default 20
elif command -v fnm &> /dev/null; then
  fnm install --corepack-enabled 20
  fnm use 20
else
  echo "Installing Node.js 20 via apt (requires sudo)..."
  echo "Update: $(date)"
  echo "If you have sudo access, run:"
  echo "  sudo apt update"
  echo "  sudo apt install nodejs=20.* npm"
  echo ""
  echo "Or use a Node version manager like nvm or fnm"
fi

echo ""
echo "After Node.js is installed, verify:"
node --version
npm --version
