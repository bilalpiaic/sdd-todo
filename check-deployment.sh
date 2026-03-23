#!/bin/bash

echo "🔍 Vercel Deployment Configuration Check"
echo "========================================"
echo ""

echo "✓ Checking required files..."
files=("vercel.json" "api/index.py" "backend/main.py" "backend/requirements.txt" "frontend/package.json")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file exists"
    else
        echo "  ❌ $file MISSING!"
    fi
done

echo ""
echo "📋 Configuration Summary:"
echo "========================="
echo ""
echo "Root Directory (set in Vercel): frontend"
echo "Framework: Next.js"
echo "Backend API Path: /api/*"
echo ""
echo "Environment Variables to set in Vercel:"
echo "  NEXT_PUBLIC_API_BASE_URL=/api"
echo ""
echo "🚀 Deployment Steps:"
echo "1. Push code to GitHub (if not already done)"
echo "2. Go to vercel.com/new"
echo "3. Import repository: bilalpiaic/sdd-todo"
echo "4. Set Root Directory to: frontend"
echo "5. Add environment variable: NEXT_PUBLIC_API_BASE_URL=/api"
echo "6. Deploy!"
echo ""
echo "📖 Full guide: See VERCEL_DEPLOYMENT.md"
