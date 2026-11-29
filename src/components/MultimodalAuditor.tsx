import React, { useState } from 'react';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Copy, 
  Check, 
  FileText, 
  Eye, 
  RefreshCw,
  Send,
  Layers
} from 'lucide-react';
import { MultimodalAnalysisResult } from '../types';
import { analyzeMultimodalDiagnostic } from '../services/geminiService';

export const MultimodalAuditor: React.FC = () => {
  const [mode, setMode] = useState<'room_seal' | 'filter_health' | 'smoke_reporting'>('room_seal');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<MultimodalAnalysisResult | null>(null);
  const [copiedGrievance, setCopiedGrievance] = useState(false);

  // Sample presets for instant testing without camera
  const SAMPLE_PRESETS = {
    room_seal: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231e293b"/><rect x="50" y="40" width="300" height="220" fill="%230f172a" stroke="%2364748b" stroke-width="8"/><line x1="200" y1="40" x2="200" y2="260" stroke="%23e2e8f0" stroke-width="4"/><text x="120" y="280" fill="%23f43f5e" font-size="14" font-family="sans-serif">Gap Detected Under Door Sweep (4mm)</text></svg>',
    filter_health: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231e293b"/><rect x="60" y="30" width="280" height="240" fill="%23334155" stroke="%2394a3b8" stroke-width="6"/><line x1="60" y1="70" x2="340" y2="70" stroke="%231e293b" stroke-width="4"/><line x1="60" y1="110" x2="340" y2="110" stroke="%23020617" stroke-width="6"/><line x1="60" y1="150" x2="340" y2="150" stroke="%23020617" stroke-width="6"/><line x1="60" y1="190" x2="340" y2="190" stroke="%23020617" stroke-width="6"/><text x="100" y="285" fill="%23f59e0b" font-size="14" font-family="sans-serif">HEPA Pleats: 80% Grey-Black Soot Saturation</text></svg>',
    smoke_reporting: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%230f172a"/><circle cx="200" cy="220" r="40" fill="%23f97316"/><path d="M160 200 Q200 120 180 60 Q220 20 240 60 Q260 120 220 200 Z" fill="%23475569" opacity="0.8"/><text x="80" y="280" fill="%23f43f5e" font-size="14" font-family="sans-serif">Visible Biomass / Plastic Smoke Column</text></svg>'
  };

  const handleSelectSample = (sampleMode: 'room_seal' | 'filter_health' | 'smoke_reporting') => {
    setMode(sampleMode);
    setSelectedImage(SAMPLE_PRESETS[sampleMode]);
    setResult(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunAnalysis = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    try {
      const res = await analyzeMultimodalDiagnostic(selectedImage, mode);
      setResult(res);
    } catch (err) {
      console.error('Diagnostic failed:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyGrievance = () => {
    if (result?.civicReportDraft) {
      const text = `${result.civicReportDraft.subject}\n\n${result.civicReportDraft.body}\n\nSubmitted via Hawa Sathi Community Watchdog.`;
      navigator.clipboard.writeText(text);
      setCopiedGrievance(true);
      setTimeout(() => setCopiedGrievance(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                Gemini Multimodal Vision
              </span>
              <span className="text-xs text-slate-400">Visual Audits & Civic Action</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
              AI Vision Inspector: Rooms, Filters & Smoke Hazards
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Upload or snap a photo. Gemini's visual reasoning model diagnoses home air leaks, estimates air filter saturation, and auto-drafts municipal grievances for illegal garbage burning.
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => { setMode('room_seal'); setSelectedImage(null); setResult(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'room_seal'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Room Drafts
            </button>
            <button
              onClick={() => { setMode('filter_health'); setSelectedImage(null); setResult(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'filter_health'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Filter Health
            </button>
            <button
              onClick={() => { setMode('smoke_reporting'); setSelectedImage(null); setResult(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'smoke_reporting'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Smoke Watchdog
            </button>
          </div>
        </div>
      </div>

      {/* Main Visual Diagnostics Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Upload / Photo Column (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-purple-400" />
              <span>
                {mode === 'room_seal' && 'Capture Window or Door Frame'}
                {mode === 'filter_health' && 'Capture Air Purifier Filter'}
                {mode === 'smoke_reporting' && 'Photograph Smoke / Garbage Fire'}
              </span>
            </h3>
            <span className="text-[11px] text-slate-500">JPG, PNG, WebP</span>
          </div>

          {/* Dropzone / Image Preview */}
          <div className="relative border-2 border-dashed border-slate-700 hover:border-purple-500/50 rounded-2xl p-4 bg-slate-950/60 min-h-[220px] flex flex-col items-center justify-center text-center transition-all">
            {selectedImage ? (
              <div className="relative w-full h-full flex flex-col items-center">
                <img
                  src={selectedImage}
                  alt="Visual Preview"
                  className="max-h-52 w-auto object-contain rounded-xl shadow-lg border border-slate-800"
                />
                <button
                  onClick={() => { setSelectedImage(null); setResult(null); }}
                  className="mt-3 text-xs text-rose-400 hover:underline"
                >
                  Remove & Choose Another
                </button>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center p-6 w-full">
                <Upload className="w-8 h-8 text-slate-500 mb-2 animate-bounce" />
                <span className="text-xs font-bold text-white">Click or drag image here</span>
                <span className="text-[11px] text-slate-400 mt-1">Take a photo with your device camera or upload a file</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Quick Demo Sample Button */}
          {!selectedImage && (
            <div className="pt-2">
              <span className="text-[11px] text-slate-400 block mb-2">Or test with a pre-configured sample scenario:</span>
              <button
                onClick={() => handleSelectSample(mode)}
                className="w-full py-2 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-purple-300 border border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Load Sample Scenario ({mode.replace('_', ' ')})</span>
              </button>
            </div>
          )}

          {/* Action Button */}
          {selectedImage && (
            <button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Gemini Vision Reasoning...</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  <span>Run Multimodal Analysis</span>
                </>
              )}
            </button>
          )}

        </div>

        {/* Results Column (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {result ? (
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-5 animate-in fade-in duration-200">
              
              {/* Header Status */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                    Diagnostic Output
                  </span>
                  <h3 className="text-base font-extrabold text-white mt-0.5">
                    {result.title}
                  </h3>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                    result.status === 'Critical Attention'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : result.status === 'Moderate Concern'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  {result.status}
                </span>
              </div>

              {/* Extra badges for specific modes */}
              {result.estimatedFilterLifespanRemaining && (
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Remaining Filter Lifespan:</span>
                  <span className="font-bold text-amber-300">{result.estimatedFilterLifespanRemaining}</span>
                </div>
              )}

              {result.draftRiskLevel && (
                <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-semibold">Infiltration Draft Risk:</span>
                  <span className="font-bold text-purple-300">{result.draftRiskLevel} Risk</span>
                </div>
              )}

              {/* Findings List */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Key Visual Findings
                </h4>
                <div className="space-y-1.5">
                  {result.findings.map((f, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-amber-400 shrink-0 mt-0.5">•</span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Actionable Recommendations
                </h4>
                <div className="space-y-1.5">
                  {result.recommendations.map((r, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-slate-200 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Civic Grievance Letter (if smoke mode) */}
              {result.civicReportDraft && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-rose-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-rose-400" />
                      Formal Municipal Complaint Auto-Drafted
                    </span>
                    <button
                      onClick={handleCopyGrievance}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white font-medium flex items-center gap-1 transition-all"
                    >
                      {copiedGrievance ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedGrievance ? 'Copied!' : 'Copy Letter'}</span>
                    </button>
                  </div>

                  <div className="text-[11px] font-mono text-slate-300 bg-slate-900/90 p-3 rounded-xl border border-slate-800 whitespace-pre-wrap max-h-48 overflow-y-auto">
                    {result.civicReportDraft.subject}
                    {'\n\n'}
                    {result.civicReportDraft.body}
                  </div>

                  <div className="text-[10px] text-slate-500">
                    Target Authorities: {result.civicReportDraft.authorities}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-20 p-8 rounded-3xl bg-slate-900/50 border border-slate-800 border-dashed flex flex-col items-center justify-center">
              <Eye className="w-10 h-10 text-purple-400 mb-3 opacity-60" />
              <h4 className="text-sm font-bold text-white">Visual Diagnostic Workspace</h4>
              <p className="text-xs text-slate-400 max-w-sm mt-1">
                Select an image on the left and run analysis. Gemini Vision will assess structural drafts, measure filter saturation, or format municipal smoke violation complaints.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
