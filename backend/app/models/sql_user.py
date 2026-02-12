from sqlalchemy import Boolean, Column, Integer, String, JSON, Float, DateTime
from app.database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    wallet_address = Column(String, unique=True, index=True, nullable=True)
    ipfs_hash = Column(String, nullable=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Biometric Data (Stored as JSON lists of floats or strings)
    # in a real system, these would be encrypted or hashed securely
    face_embedding = Column(JSON, default=[]) 
    voice_embedding = Column(JSON, default=[])
    fingerprint_key = Column(String, nullable=True) # Public key or hash

    # Reputation
    reputation_score = Column(Integer, default=100)
    reputation_history = Column(JSON, default=[])
