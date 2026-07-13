import sqlite3

# 1. Blatant Security Vulnerability (SQL Injection)
def get_user_data(user_input_id):
    conn = sqlite3.connect('users.db')
    cursor = conn.cursor()
    # Direct string formatting = textbook SQL injection
    query = f"SELECT * FROM users WHERE id = '{user_input_id}'"
    cursor.execute(query)
    return cursor.fetchall()

# 2. Severe Style & Trash Architecture
def DO_SHIT_UNFORMATTED(x,y,z):
    # No type hints, terrible naming, hardcoded sensitive credentials
    AWS_SECRET_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE" 
    if x==True: return y+z
    else:
         print("broken styling tab indentation")
         return None
