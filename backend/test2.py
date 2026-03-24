import sys
try:
    import app.main
    print("SUCCESS")
except Exception as e:
    print("ERROR_TYPE:", type(e).__name__)
    print("ERROR_MSG:", str(e))
