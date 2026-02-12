from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import sql_user

router = APIRouter()

@router.get("/user/{wallet_address}")
async def verify_user_status(wallet_address: str, db: Session = Depends(get_db)):
    """
    Public API for third-party applications to verify a user's identity status.
    Returns public non-sensitive data: Verification Status, Reputation Score, and Trust Level.
    """
    user = db.query(sql_user.User).filter(sql_user.User.wallet_address == wallet_address).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found or not verified in the registry.")

    # Calculate Trust Level based on reputation
    trust_level = "Standard"
    if user.reputation_score > 700:
        trust_level = "Tier 3 (High Trust)"
    elif user.reputation_score > 400:
        trust_level = "Tier 2 (Verified)"
    
    # Return limited public info
    return {
        "status": "verified",
        "wallet": wallet_address,
        "is_human": True, # Derived from biometric presence
        "reputation_score": user.reputation_score,
        "trust_level": trust_level,
        "joined_at": user.created_at.strftime("%Y-%m-%d"),
        # We do NOT return biometrics or PII here
    }
