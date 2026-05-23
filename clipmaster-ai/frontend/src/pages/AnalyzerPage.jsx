import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Scissors, Languages, ArrowRight, PlayCircle } from 'lucide-react';
import { getScenes, transcribe } from '../api/api';
import ProgressBar from '../components/ProgressBar';

const AnalyzerPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const videoData = state?.videoData;

  const [loading, setLoading] = useState(false);
  const [scenes, setScenes] = useState([]);
  const [transcription, setTranscription] = useState(null);
  const [selectedScenes, setSelectedScenes] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!videoData) {
      navigate('/');
      return;
    }
    analyzeVideo();
  }, [videoData]);

  const analyzeVideo = async () => {
    setLoading(true);
    try {
      setStatus('Detecting scenes...');
      const sceneRes = await getScenes(videoData.id);
      setScenes(sceneRes.data.scenes);

      setStatus('Transcribing audio...');
      const transcribeRes = await transcribe(videoData.id);
      setTranscription(transcribeRes.data);

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const toggleScene = (sceneId) => {
    setSelectedScenes(prev =>
      prev.includes(sceneId)
        ? prev.filter(id => id !== sceneId)
        : [...prev, sceneId]
    );
  };

  const handleNext = () => {
    const finalScenes = scenes.filter(s => selectedScenes.includes(s.id));
    navigate('/editor', {
      state: {
        videoData,
        scenes: finalScenes.length > 0 ? finalScenes : scenes,
        transcription
      }
    });
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] space-y-8">
        <div className="w-24 h-24 border-t-4 border-primary rounded-full animate-spin"></div>
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-semibold">Analyzing Video</h3>
          <p className="text-slate-400">{status}</p>
        </div>
        <ProgressBar progress={scenes.length > 0 ? 80 : 40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Scene Analyzer</h2>
          <p className="text-slate-400">Detected {scenes.length} scenes in "{videoData?.title || 'Video'}"</p>
        </div>
        <button
          onClick={handleNext}
          className="btn-primary flex items-center gap-2"
        >
          Proceed to Editor <ArrowRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Scissors size={20} className="text-primary" /> Detected Scenes
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {scenes.map((scene) => (
              <div
                key={scene.id}
                onClick={() => toggleScene(scene.id)}
                className={`card p-4 cursor-pointer transition-all ${
                  selectedScenes.includes(scene.id)
                    ? 'border-primary ring-1 ring-primary bg-primary/5'
                    : 'hover:border-slate-500'
                }`}
              >
                <div className="aspect-video bg-dark rounded mb-3 flex items-center justify-center text-slate-700">
                  <PlayCircle size={32} />
                </div>
                <div className="text-xs font-mono text-slate-400">
                  {scene.start_time.toFixed(1)}s - {scene.end_time.toFixed(1)}s
                </div>
                <div className="text-sm font-medium mt-1">Scene #{scene.id}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Languages size={20} className="text-primary" /> Transcription
          </h3>
          <div className="card h-[500px] overflow-y-auto space-y-4 text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
            {transcription?.segments.map((seg, i) => (
              <div key={i} className="p-2 rounded hover:bg-slate-800 transition-colors">
                <span className="text-primary font-mono mr-2">[{seg.start.toFixed(1)}s]</span>
                {seg.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyzerPage;
