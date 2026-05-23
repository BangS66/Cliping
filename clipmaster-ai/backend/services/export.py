import os
import zipfile
from services.transcription import generate_srt

def export_project(video_data, clips, transcription, output_folder="static"):
    try:
        project_id = video_data.get("filename", "project").split('.')[0]
        zip_filename = f"project_{project_id}.zip"
        zip_path = os.path.join(output_folder, zip_filename)

        with zipfile.ZipFile(zip_path, 'w') as zipf:
            # Add original video metadata or info (simulated)
            zipf.writestr("info.txt", f"Original: {video_data.get('title')}\nClips generated: {len(clips)}")

            # Add SRT
            if transcription:
                srt_content = generate_srt(transcription.get('segments', []))
                zipf.writestr("subtitles.srt", srt_content)

            # Add clips (in a real app, we'd copy the files, here we just refer to them)
            for i, clip in enumerate(clips):
                if os.path.exists(clip['path']):
                    zipf.write(clip['path'], arcname=f"clips/{clip['filename']}")

        return {
            "zip_path": zip_path,
            "zip_filename": zip_filename,
            "url": f"/static/{zip_filename}"
        }
    except Exception as e:
        raise Exception(f"Export failed: {str(e)}")
