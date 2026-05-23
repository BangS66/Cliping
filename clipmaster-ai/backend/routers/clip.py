from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel
from typing import List, Optional
from services.clipping import create_clip, auto_detect_highlights
from services.export import export_project
from models.database import SessionLocal, Video

router = APIRouter()

class ClipOptions(BaseModel):
    aspect_ratio: str = "16:9"
    preset: str = "Cinematic"
    add_captions: bool = False

class AutoClipRequest(BaseModel):
    video_id: int
    options: Optional[ClipOptions] = None

@router.post("/auto-clip")
async def auto_clip(request: AutoClipRequest, background_tasks: BackgroundTasks):
    db = SessionLocal()
    video = db.query(Video).filter(Video.id == request.video_id).first()
    if not video:
        db.close()
        raise HTTPException(status_code=404, detail="Video not found")

    # In a real app, we'd use background_tasks to process this
    # For this demo, we'll keep it simple but acknowledge the need
    try:
        highlights = auto_detect_highlights(video.path, video.scenes, video.transcription)
        clips = []
        for h in highlights:
            clip = create_clip(video.path, h['start_time'], h['end_time'], options=request.options.dict() if request.options else {})
            clips.append(clip)
        db.close()
        return {"clips": clips}
    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))
