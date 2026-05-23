# ClipMaster AI - Backend

## Setup
1. Create a virtual environment: `python -m venv venv`
2. Activate it:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Run the server: `uvicorn main:app --reload --port 8000`

## Features
- YouTube downloading (Pytube)
- Scene detection (PySceneDetect)
- Audio transcription (OpenAI Whisper)
- Video clipping & editing (MoviePy)
- Project export (ZIP)
