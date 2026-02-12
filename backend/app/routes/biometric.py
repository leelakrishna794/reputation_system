from fastapi import APIRouter, HTTPException, Body
from app.services.face_recognition import face_service

router = APIRouter()

@router.post("/extract-face")
async def extract_face(image_data: str = Body(..., embed=True)):
    embedding = await face_service.get_embedding(image_data)
    return {"embedding": embedding}

@router.post("/verify-face")
async def verify_face(image_data: str = Body(..., embed=True)):
    # Mock verification against a hardcoded embedding or similar
    is_match = await face_service.verify_face(image_data, [])
    return {"match": is_match}
