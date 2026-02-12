from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: EmailStr
    wallet_address: Optional[str] = None

class UserCreate(UserBase):
    face: str # Base64 string
    voice: Optional[str] = None # Base64 audio or feature vector
    fingerprint: Optional[str] = None # Public key or signature

class UserInDB(UserBase):
    id: str
    ipfs_hash: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_verified: bool = False
    face_embedding: List[float] = [] # Store embedding for verification

class BiometricData(BaseModel):
    face_encoding: List[float]
    voice_encoding: Optional[List[float]] = None

class ReputationScore(BaseModel):
    user_id: str
    score: int
    level: str
    history: List[dict] = []
