import requests
import json

url = "http://localhost:8000/api/ai/chat"
headers = {"Content-Type": "application/json"}
payload = {
    "message": "Hello, this is a test.",
    "conversation_history": [],
    "context": {
        "currentPath": "/market",
        "timestamp": "2024-01-01T00:00:00Z"
    }
}

try:
    print(f"Sending POST request to {url}...")
    response = requests.post(url, headers=headers, json=payload)
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.text}")
except Exception as e:
    print(f"Exception happened: {e}")
