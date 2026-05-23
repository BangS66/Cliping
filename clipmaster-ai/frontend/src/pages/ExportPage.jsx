import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, FileArchive, Play, ExternalLink, RefreshCw } from 'lucide-react';
import { exportProject } from '../api/api';
import VideoPlayer from '../components/VideoPlayer';

const ExportPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { videoData, clips, transcription } = state || {};

  const [exporting, setExporting] = useState(false);
  const [zipUrl, setZipUrl] = useState(null);
  const [activeClip, setActiveClip] = useState(clips?.[0]);

  if (!videoData || !clips) {
    navigate('/');
    return null;
  }

  const handleFullExport = async () => {
    setExporting(true);
    try {
      const response = await exportProject(videoData, clips, transcription);
      setZipUrl(response.data.url);
      setExporting(false);
    } catch (err) {
      console.error(err);
      setExporting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
          Ready for Export!
        </h2>
        <p className="text-slate-400">Preview your clips and download the full project</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Preview Player */}
        <div className="lg:col-span-2 space-y-4">
          {activeClip && (
            <>
              <VideoPlayer key={activeClip.url} src={activeClip.url} />
              <div className="flex justify-between items-center bg-slate-900 p-4 rounded-lg border border-slate-800">
                <span className="font-medium">{activeClip.filename}</span>
                <a
                  href={activeClip.url}
                  download
                  className="text-primary hover:text-blue-400 flex items-center gap-2 text-sm font-bold"
                >
                  <Download size={16} /> Download This Clip
                </a>
              </div>
            </>
          )}
        </div>

        {/* Clips List */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Generated Clips</h3>
            <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">{clips.length} Clips</span>
          </div>
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
            {clips.map((clip, i) => (
              <div
                key={i}
                onClick={() => setActiveClip(clip)}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center gap-4 ${
                  activeClip === clip
                    ? 'bg-primary/10 border-primary shadow-lg shadow-primary/10'
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="w-12 h-12 bg-dark rounded flex items-center justify-center text-slate-500">
                  <Play size={20} fill={activeClip === clip ? 'currentColor' : 'none'} />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="text-sm font-medium truncate">{clip.filename}</div>
                  <div className="text-xs text-slate-500">1080p • MP4</div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 space-y-4">
            {!zipUrl ? (
              <button
                onClick={handleFullExport}
                disabled={exporting}
                className="w-full btn-primary flex items-center justify-center gap-2 py-4"
              >
                {exporting ? <RefreshCw className="animate-spin" /> : <FileArchive />}
                Download Full Project ZIP
              </button>
            ) : (
              <a
                href={zipUrl}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 shadow-xl shadow-green-500/20"
              >
                <Download /> Click to Download ZIP
              </a>
            )}
            <button
              onClick={() => navigate('/')}
              className="w-full bg-slate-800 hover:bg-slate-700 py-3 rounded-lg text-slate-300 transition-colors"
            >
              Process Another Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
