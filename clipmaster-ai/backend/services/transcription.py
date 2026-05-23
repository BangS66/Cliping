import whisper
import os

def transcribe_video(video_path: str):
    try:
        # Load model (tiny for speed, can be upgraded to base/small/medium/large)
        model = whisper.load_model("tiny")

        # Transcribe
        result = model.transcribe(video_path)

        # Format segments for easier use in frontend
        segments = []
        for segment in result['segments']:
            segments.append({
                'start': segment['start'],
                'end': segment['end'],
                'text': segment['text'].strip()
            })

        return {
            "text": result['text'],
            "segments": segments,
            "language": result['language']
        }
    except Exception as e:
        raise Exception(f"Transcription failed: {str(e)}")

def generate_srt(segments):
    srt_content = ""
    for i, segment in enumerate(segments):
        start = format_timestamp(segment['start'])
        end = format_timestamp(segment['end'])
        srt_content += f"{i+1}\n{start} --> {end}\n{segment['text']}\n\n"
    return srt_content

def format_timestamp(seconds):
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    msecs = int((seconds % 1) * 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{msecs:03d}"
