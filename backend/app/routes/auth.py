from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import UserCreate
from app.models import sql_user

router = APIRouter()

@router.post("/register")
async def register(user: UserCreate, db: Session = Depends(get_db)):
    # 1. Process Face
    from app.services.face_recognition import face_service
    face_embedding = await face_service.get_embedding(user.face)
    if not face_embedding:
        raise HTTPException(status_code=400, detail="No face detected.")

    # 2. Process Voice (Placeholder)
    # In real app: strict voice print comparison
    voice_embedding = []
    if user.voice:
        # Mock processing
        voice_embedding = [0.1, 0.2] 

    # 3. Process Fingerprint (Placeholder)
    # In real app: WebAuthn signature verification
    fingerprint_key = user.fingerprint if user.fingerprint else "mock_fingerprint_key"

    # 4. IPFS & Blockchain
    ipfs_hash = f"QmKpT...{user.name}" 
    from app.blockchain.interaction import register_identity
    try:
        if user.wallet_address:
             receipt = register_identity(ipfs_hash)
             tx_hash = receipt.transactionHash.hex()
        else:
             tx_hash = "no_wallet_provided"
    except Exception as e:
        import traceback
        with open("backend_error.log", "w") as f:
            f.write(traceback.format_exc())
        tx_hash = "error_on_chain"

    # 5. Save to DB
    new_user = sql_user.User(
        name=user.name,
        email=user.email,
        wallet_address=user.wallet_address,
        ipfs_hash=ipfs_hash,
        is_verified=True,
        face_embedding=face_embedding,
        voice_embedding=voice_embedding,
        fingerprint_key=fingerprint_key
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {"message": "User registered successfully", "user_id": new_user.id, "tx_hash": tx_hash}

@router.post("/login")
async def login(login_data: UserCreate, db: Session = Depends(get_db)): 
    # For prototype, we search all users. In prod, search by wallet or email first.
    users = db.query(sql_user.User).all()

    from app.services.face_recognition import face_service
    
    # 1. Verify Face First (Most computationally expensive)
    # We iterate to find the user with matching face
    matched_user = None
    for user in users:
        is_face_match = await face_service.verify_face(login_data.face, user.face_embedding)
        if is_face_match:
            matched_user = user
            break
    
    if not matched_user:
        raise HTTPException(status_code=401, detail="Face verification failed. User not recognized.")

    # 2. Verify Fingerprint (Device Check)
    # Check if the submitted fingerprint key matches the stored one
    if login_data.fingerprint and matched_user.fingerprint_key:
        if login_data.fingerprint != matched_user.fingerprint_key:
             raise HTTPException(status_code=401, detail="Fingerprint/Device not recognized. Please use registered device.")
    elif matched_user.fingerprint_key and not login_data.fingerprint:
         raise HTTPException(status_code=401, detail="Fingerprint required.")

    # 3. Verify Voice (Basic Check)
    # Ensure audio data is provided if user has voice enrolled
    # In a full system, we would run speaker verification model here
    if matched_user.voice_embedding and len(matched_user.voice_embedding) > 0:
        if not login_data.voice or len(login_data.voice) < 100: # Simple size check for base64
             raise HTTPException(status_code=401, detail="Voice verification failed. No audio provided.")
    
    # All checks passed
    return {"message": "Login successful", "user": {"name": matched_user.name, "email": matched_user.email, "wallet": matched_user.wallet_address}}

@router.get("/users")
async def get_users(db: Session = Depends(get_db)):
    return db.query(sql_user.User).all()
