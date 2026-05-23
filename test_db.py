import sys
import os
from unittest.mock import MagicMock

# Mocking
sys.modules['whisper'] = MagicMock()
sys.modules['pytube'] = MagicMock()
sys.modules['scenedetect'] = MagicMock()
sys.modules['moviepy'] = MagicMock()
sys.modules['moviepy.editor'] = MagicMock()
sys.modules['fastapi'] = MagicMock()

sys.path.append(os.path.join(os.getcwd(), 'clipmaster-ai/backend'))

try:
    from models.database import Video, engine, SessionLocal
    print("Database models imported successfully.")

    # Test session
    db = SessionLocal()
    print("Database session created.")
    db.close()

    if os.path.exists("clipmaster.db"):
        print("SQLite database file created.")
    else:
        print("SQLite database file NOT found!")

except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
