
import requests
import base64

# Create a dummy 1x1 pixel base64 image
dummy_image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="

payload = {
    "name": "Test User",
    "email": "test@example.com",
    "wallet_address": "0x1234567890123456789012345678901234567890",
    "face": dummy_image
}

try:
    response = requests.post("http://localhost:8000/register", json=payload)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
