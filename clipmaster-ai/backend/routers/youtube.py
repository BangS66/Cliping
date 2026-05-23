from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.downloader import download_youtube_video
from models.database import SessionLocal, Video

router = APIRouter()

class YouTubeRequest(BaseModel):
    url: str

@router.post("/from-youtube")
async def from_youtube(request: YouTubeRequest):
    try:
        result = download_youtube_video(request.url)

        # Save to Database
        db = SessionLocal()
        new_video = Video(
            title=result['title'],
            filename=result['filename'],
            path=result['path'],
            duration=result['duration']
        )
        db.add(new_video)
        db.commit()
        db.refresh(new_video)

        video_id = new_video.id
        db.close()

        result['id'] = video_id
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
