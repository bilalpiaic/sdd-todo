import sys
import os

# Add backend to Python path so we can import from it
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from backend.main import app

# Vercel expects a variable named 'app' or 'handler'
handler = app
