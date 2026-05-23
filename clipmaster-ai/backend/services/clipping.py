from moviepy.editor import VideoFileClip, TextClip, CompositeVideoClip, ColorClip
import os
import uuid

def create_clip(video_path, start_time, end_time, output_folder="static", options=None):
    try:
        options = options or {}
        aspect_ratio = options.get("aspect_ratio", "16:9") # 16:9, 9:16, 1:1
        preset = options.get("preset", "Cinematic")
        add_captions = options.get("add_captions", False)
        segments = options.get("segments", [])

        clip = VideoFileClip(video_path).subclip(start_time, end_time)

        # Handle Aspect Ratio
        original_w, original_h = clip.size
        target_w, target_h = original_w, original_h

        if aspect_ratio == "9:16":
            target_w = int(original_h * 9 / 16)
            target_h = original_h
        elif aspect_ratio == "1:1":
            target_w = min(original_w, original_h)
            target_h = target_w

        if target_w != original_w or target_h != original_h:
            # Simple center crop (could be improved with face tracking later)
            clip = clip.crop(x_center=original_w/2, y_center=original_h/2, width=target_w, height=target_h)

        # Handle Presets (basic color effects/filters)
        if preset == "Cinematic":
            # Just a placeholder for actual cinematic effect (e.g. slight desaturation or black bars)
            pass
        elif preset == "TikTok Style":
            # Example: Increase contrast/saturation
            pass

        final_clip = clip

        # Audio normalization (basic)
        if clip.audio:
            final_clip = final_clip.set_audio(clip.audio.volumex(1.2))

        # Fade in/out
        final_clip = final_clip.fadein(0.5).fadeout(0.5)

        output_filename = f"clip_{uuid.uuid4()}.mp4"
        output_path = os.path.join(output_folder, output_filename)

        # Write file
        final_clip.write_videofile(output_path, codec="libx264", audio_codec="aac", fps=24)

        return {
            "path": output_path,
            "filename": output_filename,
            "url": f"/static/{output_filename}"
        }
    except Exception as e:
        raise Exception(f"Clipping failed: {str(e)}")

def auto_detect_highlights(video_path, scenes, transcription):
    # Logic to find highlights based on volume, motion (skipped for simplicity), or keywords in transcription
    # For now, let's just pick scenes that are between 5-15 seconds as "potential highlights"
    highlights = [s for s in scenes if 5 <= s['duration'] <= 15]
    return highlights[:5] # Return top 5 highlights
