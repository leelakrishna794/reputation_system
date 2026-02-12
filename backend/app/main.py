from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth, reputation, biometric, verify

app = FastAPI(
    title="Decentralized Identity System API",
    description="API for Biometric Identity and Reputation System",
    version="1.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, tags=["Authentication"])
app.include_router(biometric.router, prefix="/biometric", tags=["Biometric"])
app.include_router(reputation.router, prefix="/reputation", tags=["Reputation"])
app.include_router(verify.router, prefix="/api/verify", tags=["External Verification"])

@app.get("/")
async def root():
    return {"message": "Welcome to the Decentralized Identity System API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
