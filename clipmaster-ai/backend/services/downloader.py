from pytube import YouTube
import os
import uuid

def download_youtube_video(url: str, output_path: str = "uploads"):
    try:
        yt = YouTube(url)
        # Get the highest resolution stream
        stream = yt.streams.filter(progressive=True, file_extension='mp4').order_by('resolution').desc().first()

        filename = f"{uuid.uuid4()}_{stream.default_filename}"
        file_path = os.path.join(output_path, filename)

        stream.download(output_path=output_path, filename=filename)

        return {
            "title": yt.title,
            "path": file_path,
            "filename": filename,
            "duration": yt.length
        }
    except Exception as e:
        raise Exception(f"Failed to download YouTube video: {str(e)}")
