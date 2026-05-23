from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.scene_detect import detect_scenes
from services.transcription import transcribe_video
from models.database import SessionLocal, Video

router = APIRouter()

class DetectRequest(BaseModel):
    video_id: int

@router.post("/scenes")
async def get_scenes(request: DetectRequest):
    db = SessionLocal()
    video = db.query(Video).filter(Video.id == request.video_id).first()
    if not video:
        db.close()
        raise HTTPException(status_code=404, detail="Video not found")

    try:
        scenes = detect_scenes(video.path)
        video.scenes = scenes
        db.commit()
        db.close()
        return {"scenes": scenes}
    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/transcribe")
async def get_transcription(request: DetectRequest):
    db = SessionLocal()
    video = db.query(Video).filter(Video.id == request.video_id).first()
    if not video:
        db.close()
        raise HTTPException(status_code=404, detail="Video not found")

    try:
        transcription = transcribe_video(video.path)
        video.transcription = transcription
        db.commit()
        db.close()
        return transcription
    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))
