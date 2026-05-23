from scenedetect import detect, ContentDetector, SceneManager, open_video
import os

def detect_scenes(video_path: str, threshold: float = 27.0):
    try:
        # Detect scenes using ContentDetector
        scene_list = detect(video_path, ContentDetector(threshold=threshold))

        scenes = []
        for i, scene in enumerate(scene_list):
            scenes.append({
                'id': i + 1,
                'start_time': scene[0].get_seconds(),
                'end_time': scene[1].get_seconds(),
                'duration': scene[1].get_seconds() - scene[0].get_seconds()
            })

        return scenes
    except Exception as e:
        raise Exception(f"Scene detection failed: {str(e)}")
