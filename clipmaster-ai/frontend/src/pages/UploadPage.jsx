import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Youtube, CheckCircle, AlertCircle } from 'lucide-react';
import { uploadVideo, fromYoutube } from '../api/api';
import ProgressBar from '../components/ProgressBar';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError('');
    setProgress(10);

    try {
      const response = await uploadVideo(file);
      setProgress(100);
      setTimeout(() => {
        navigate('/analyzer', { state: { videoData: response.data } });
      }, 500);
    } catch (err) {
      setError('Failed to upload video. Please try again.');
      setLoading(false);
    }
  };

  const handleYoutubeSubmit = async (e) => {
    e.preventDefault();
    if (!youtubeUrl) return;

    setLoading(true);
    setError('');
    setProgress(20);

    try {
      const response = await fromYoutube(youtubeUrl);
      setProgress(100);
      setTimeout(() => {
        navigate('/analyzer', { state: { videoData: response.data } });
      }, 500);
    } catch (err) {
      setError('Failed to process YouTube link. Make sure the URL is valid.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold">Transform Your Videos with AI</h2>
        <p className="text-slate-400">Upload a file or paste a YouTube link to get started with auto-clipping.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="card space-y-6 flex flex-col items-center text-center group hover:border-primary/50 transition-colors">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <Upload size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Local Upload</h3>
            <p className="text-sm text-slate-400">MP4, MOV, MKV supported</p>
          </div>
          <form onSubmit={handleFileUpload} className="w-full space-y-4">
            <input
              type="file"
              className="hidden"
              id="video-upload"
              onChange={(e) => setFile(e.target.files[0])}
              accept="video/*"
            />
            <label
              htmlFor="video-upload"
              className="block w-full py-3 px-4 border-2 border-dashed border-slate-700 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors"
            >
              {file ? file.name : "Select Video File"}
            </label>
            <button
              disabled={!file || loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              Upload Video
            </button>
          </form>
        </div>

        {/* YouTube Section */}
        <div className="card space-y-6 flex flex-col items-center text-center group hover:border-accent/50 transition-colors">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
            <Youtube size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">YouTube URL</h3>
            <p className="text-sm text-slate-400">Import directly from YouTube</p>
          </div>
          <form onSubmit={handleYoutubeSubmit} className="w-full space-y-4">
            <input
              type="text"
              placeholder="https://youtube.com/watch?v=..."
              className="w-full bg-dark border border-slate-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
            />
            <button
              disabled={!youtubeUrl || loading}
              className="bg-accent hover:bg-indigo-600 text-white font-bold py-3 px-4 rounded w-full transition-all disabled:opacity-50"
            >
              Import Video
            </button>
          </form>
        </div>
      </div>

      {loading && (
        <div className="card animate-pulse">
          <ProgressBar progress={progress} label="Processing Video..." />
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-lg border border-red-400/20">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
