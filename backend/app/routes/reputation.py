from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import sql_user

router = APIRouter()

@router.get("/{user_address}")
async def get_reputation(user_address: str, db: Session = Depends(get_db)):
    # Fetch from SQLite
    user = db.query(sql_user.User).filter(sql_user.User.wallet_address == user_address).first()
    
    if not user:
        # If user not found in DB, return default/empty
        return {
            "user_id": user_address,
            "score": 0,
            "level": "New User",
            "history": []
        }

    # In a real app, we might also sync with blockchain here if needed
    # from app.blockchain.interaction import get_reputation as get_rep_chain
    # on_chain_score = get_rep_chain(user_address)
    
    return {
        "user_id": user_address,
        "score": user.reputation_score,
        "level": "Verified Entity" if user.reputation_score > 700 else "Standard User",
        "history": user.reputation_history if user.reputation_history else []
    }

@router.post("/update")
async def update_reputation(user_id: str, change: int, db: Session = Depends(get_db)):
    # TODO: Update on Blockchain
    return {"message": "Reputation updated", "new_score": 800}
