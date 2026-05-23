import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const uploadVideo = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const fromYoutube = (url) => api.post('/from-youtube', { url });

export const getScenes = (videoId) => api.post('/scenes', { video_id: videoId });

export const transcribe = (videoId) => api.post('/transcribe', { video_id: videoId });

export const autoClip = (videoId, options) =>
  api.post('/auto-clip', { video_id: videoId, options });

export const manualClip = (videoPath, startTime, endTime, options) =>
  api.post('/manual-clip', { video_path: videoPath, start_time: startTime, end_time: endTime, options });

export const exportProject = (videoData, clips, transcription) =>
  api.post('/export', { video_data: videoData, clips, transcription });

export default api;
