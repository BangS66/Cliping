import sys
import os
from unittest.mock import MagicMock

# Mocking heavy libraries before importing main
sys.modules['whisper'] = MagicMock()
sys.modules['pytube'] = MagicMock()
sys.modules['scenedetect'] = MagicMock()
sys.modules['moviepy'] = MagicMock()
sys.modules['moviepy.editor'] = MagicMock()

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), 'clipmaster-ai/backend'))

try:
    from main import app
    print("FastAPI application imported successfully.")

    # Check if routes are registered
    routes = [route.path for route in app.routes]
    expected_routes = [
        "/api/upload",
        "/api/from-youtube",
        "/api/scenes",
        "/api/transcribe",
        "/api/auto-clip",
        "/api/manual-clip",
        "/api/export"
    ]

    for route in expected_routes:
        if any(route in r for r in routes):
            print(f"Route {route} is registered.")
        else:
            print(f"Route {route} is NOT registered!")
            sys.exit(1)

    print("All core routes are registered successfully.")
    sys.exit(0)
except Exception as e:
    print(f"Error during backend verification: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
