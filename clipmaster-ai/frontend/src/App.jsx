import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UploadPage from './pages/UploadPage';
import AnalyzerPage from './pages/AnalyzerPage';
import EditorPage from './pages/EditorPage';
import ExportPage from './pages/ExportPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <header className="bg-secondary/50 backdrop-blur-md border-b border-slate-800 p-4 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              ClipMaster AI
            </h1>
          </div>
        </header>

        <main className="flex-grow container mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<UploadPage />} />
            <Route path="/analyzer" element={<AnalyzerPage />} />
            <Route path="/editor" element={<EditorPage />} />
            <Route path="/export" element={<ExportPage />} />
          </Routes>
        </main>

        <footer className="p-4 text-center text-slate-500 text-sm">
          &copy; 2023 ClipMaster AI. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;
