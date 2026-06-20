from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from routers import auth, profile, discover, matches
from database import create_tables

load_dotenv()

# Create database tables
create_tables()

app = FastAPI(
    title="UAM Connect API",
    description="University student connection app",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(discover.router)
app.include_router(matches.router)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to UAM Connect API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}