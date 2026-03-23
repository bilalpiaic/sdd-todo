from backend.main import app

# This makes the FastAPI app available as a Vercel serverless function
handler = app
