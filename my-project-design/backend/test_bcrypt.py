from app.core.security import get_password_hash, verify_password

try:
    pwd = "password123"
    hashed = get_password_hash(pwd)
    print(f"Hash: {hashed}")
    valid = verify_password(pwd, hashed)
    print(f"Verify: {valid}")
except Exception as e:
    print(f"Error: {e}")
