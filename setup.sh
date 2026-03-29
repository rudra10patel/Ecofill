#!/bin/bash

# ============================================
# ECO FILL - QUICK START & SETUP SCRIPT
# ============================================

echo "🌿 Eco Fill - Setup Script"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if MongoDB is running
echo ""
echo "Checking MongoDB connection..."
if command -v mongod &> /dev/null
then
    echo "✅ MongoDB found"
else
    echo "⚠️ MongoDB not found in PATH (but might be installed)"
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]
then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env if it doesn't exist
if [ ! -f .env ]
then
    echo ""
    echo "Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your values:"
    echo "   - MONGODB_URI"
    echo "   - JWT_SECRET"
    echo "   - SMTP credentials (optional)"
fi

echo ""
echo "=================================="
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Start MongoDB: mongod"
echo "2. Start the app: npm run dev"
echo "3. Open: http://localhost:5000"
echo ""
echo "🚀 Happy coding!"
