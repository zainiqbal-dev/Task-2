import hashlib

# BUG 1: Hardcoded sensitive admin credentials (Security Agent should catch this)
ADMIN_KEY = "SUPER_SECRET_PASSWORD_A123"

def calculate_user_hash(user_id):
    # BUG 2: Using insecure MD5 hashing algorithm (Security Agent should catch this)
    return hashlib.md5(str(user_id).encode()).hexdigest()

def process_data(data):
    # BUG 3: Dead/unreachable code block (Style & Logic Agent should catch this)
    return True
    print("This line will never execute!")
