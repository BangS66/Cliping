import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Settings, Layout, Wand2, Download, Save } from 'lucide-react';
import { autoClip } from '../api/api';
import ProgressBar from '../components/ProgressBar';

const EditorPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { videoData, scenes, transcription } = state || {};

  const [options, setOptions] = useState({
    aspect_ratio: '16:9',
    preset: 'Cinematic',
    add_captions: true
  });
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  if (!videoData) {
    navigate('/');
    return null;
  }

  const handleAutoClip = async () => {
    setLoading(true);
    setProgress(20);
    try {
      const response = await autoClip(videoData.id, options);
      setProgress(100);
      setTimeout(() => {
        navigate('/export', {
          state: {
            videoData,
            clips: response.data.clips,
            transcription
          }
        });
      }, 500);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-3xl font-bold">Smart Editor</h2>
          <p className="text-slate-400">Configure your clips and style presets</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Layout size={20} className="text-primary" /> Export Configuration
            </h3>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                  {['16:9', '9:16', '1:1'].map(ratio => (
                    <button
                      key={ratio}
                      onClick={() => setOptions({...options, aspect_ratio: ratio})}
                      className={`py-2 text-sm rounded border transition-all ${
                        options.aspect_ratio === ratio
                          ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">Style Preset</label>
                <select
                  className="w-full bg-slate-800 border border-slate-700 rounded py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  value={options.preset}
                  onChange={(e) => setOptions({...options, preset: e.target.value})}
                >
                  <option>Cinematic</option>
                  <option>TikTok Style</option>
                  <option>YouTube Short</option>
                  <option>Instagram Reels</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded border border-slate-700/50">
              <div className="space-y-1">
                <div className="font-medium">Auto Captions</div>
                <div className="text-xs text-slate-500">Burn subtitles directly into the video</div>
              </div>
              <input
                type="checkbox"
                className="w-5 h-5 accent-primary cursor-pointer"
                checked={options.add_captions}
                onChange={(e) => setOptions({...options, add_captions: e.target.checked})}
              />
            </div>
          </div>

          <div className="card bg-gradient-to-br from-slate-900 to-indigo-900/20 border-primary/20 space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/20 rounded-lg text-primary">
                <Wand2 size={24} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">AI Auto-Clipping</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Our AI will automatically detect the most engaging moments based on motion,
                  audio intensity, and dialogue to generate short-form content for you.
                </p>
              </div>
            </div>
            <button
              onClick={handleAutoClip}
              disabled={loading}
              className="w-full bg-primary hover:bg-blue-600 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? "Generating Clips..." : "Generate Magic Clips"} <Wand2 size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Save size={20} className="text-primary" /> Summary
          </h3>
          <div className="card space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Total Scenes</span>
              <span className="font-mono">{scenes?.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Target Clips</span>
              <span className="font-mono">~5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Target Quality</span>
              <span className="font-mono text-green-400">1080p / 24fps</span>
            </div>
            <div className="pt-4 border-t border-slate-800">
              <div className="text-xs text-slate-500 italic">
                * Processing time depends on video length and selected preset.
              </div>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 bg-dark/80 backdrop-blur-sm z-[100] flex items-center justify-center p-8">
          <div className="max-w-md w-full card space-y-6 shadow-2xl">
            <h3 className="text-2xl font-bold text-center">Exporting Your Masterpiece</h3>
            <ProgressBar progress={progress} label="Rendering clips and applying styles..." />
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorPage;
