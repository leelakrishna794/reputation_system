from deepface import DeepFace
import numpy as np
import base64
import cv2
import os
import tempfile
from typing import List, Optional

class FaceRecognitionService:
    def __init__(self):
        # Models are loaded on demand by DeepFace, or we can warm them up.
        # "VGG-Face", "Facenet", "Facenet512", "OpenFace", "DeepFace", "DeepID", "ArcFace", "Dlib", "SFace"
        self.model_name = "Facenet"

    def _decode_image(self, image_data: str) -> str:
        """Decodes base64 image and saves to a temp file for DeepFace."""
        try:
            if "," in image_data:
                image_data = image_data.split(",")[1]
            
            img_bytes = base64.b64decode(image_data)
            
            # DeepFace mostly works with file paths or numpy arrays
            # Let's save to a temp file to be safe with DeepFace's diverse backend handling
            # or try to decode to numpy
            nparr = np.frombuffer(img_bytes, np.uint8)
            img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            
            if img is None:
                raise ValueError("Could not decode image")
                
            return img
        except Exception as e:
            print(f"Error decoding image: {e}")
            raise ValueError("Invalid image data")

    async def get_embedding(self, image_data: str) -> List[float]:
        try:
            img = self._decode_image(image_data)
            
            # Represent function returns a list of dicts
            embedding_objs = DeepFace.represent(
                img_path=img,
                model_name=self.model_name,
                enforce_detection=False # Set to False to avoid error if face detection fails on low quality
            )
            
            if not embedding_objs:
                 raise ValueError("No face detected")
            
            # Take the first face
            return embedding_objs[0]["embedding"]
        except Exception as e:
            print(f"Embedding error: {e}")
            return []

    async def verify_face(self, image_data: str, stored_embedding: List[float]) -> bool:
        if not stored_embedding:
            return False
            
        try:
            current_embedding = await self.get_embedding(image_data)
            if not current_embedding:
                print("No face detected in current image.")
                return False
            
            # Calculate Cosine Similarity
            a = np.array(stored_embedding)
            b = np.array(current_embedding)
            
            dot_product = np.dot(a, b)
            norm_a = np.linalg.norm(a)
            norm_b = np.linalg.norm(b)
            
            cosine_similarity = dot_product / (norm_a * norm_b)
            
            # Strict threshold for security
            # Cosine Similarity: 1.0 = identical, -1.0 = opposite
            # Facenet loose: 0.4 distance (0.6 similarity)
            # Strict: 0.75 similarity
            
            threshold = 0.75 
            is_match = cosine_similarity > threshold
            
            print(f"Face Verification: Similarity={cosine_similarity:.4f}, Threshold={threshold}, Match={is_match}")
            
            return is_match
            
        except Exception as e:
            print(f"Verification error: {e}")
            return False

face_service = FaceRecognitionService()
