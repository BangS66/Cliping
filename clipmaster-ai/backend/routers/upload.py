from fastapi import APIRouter, UploadFile, File, HTTPException
import os
import uuid
import shutil
from models.database import SessionLocal, Video

router = APIRouter()

UPLOAD_DIR = "uploads"

@router.post("/upload")
async def upload_video(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(('.mp4', '.mov', '.mkv')):
        raise HTTPException(status_code=400, detail="Invalid file type")

    filename = f"{uuid.uuid4()}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Save to Database
        db = SessionLocal()
        new_video = Video(
            title=file.filename,
            filename=filename,
            path=file_path,
            duration=0 # Will be updated after analysis
        )
        db.add(new_video)
        db.commit()
        db.refresh(new_video)

        video_id = new_video.id
        db.close()

        return {
            "id": video_id,
            "filename": filename,
            "path": file_path,
            "message": "Upload successful"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
