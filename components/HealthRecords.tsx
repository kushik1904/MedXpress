import React, { useState, useRef } from 'react';
import { Upload, FileText, Brain, Check, AlertCircle, Loader2, X, FileImage, Shield } from 'lucide-react';
import { analyzeHealthDocument } from '../services/geminiService';

interface HealthRecord {
  id: string;
  name: string;
  date: string;
  type: string;
  analysis?: string;
  imageUrl?: string;
}

const HealthRecords: React.FC = () => {
  const [records, setRecords] = useState<HealthRecord[]>([
    { id: '1', name: 'Blood Work - CBC', date: 'Oct 15, 2023', type: 'Lab Report', analysis: '**Normal Range**\nAll blood cell counts appear within healthy limits.' },
    { id: '2', name: 'Cardiology Referral', date: 'Sep 28, 2023', type: 'Referral', analysis: '**Referral Note**\nPatient referred for routine checkup due to family history.' }
  ]);
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert("Please upload an image file (JPG, PNG). PDF support coming soon.");
      return;
    }

    // Create a local preview and temporary record
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      
      const newRecord: HealthRecord = {
        id: Date.now().toString(),
        name: file.name,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        type: 'Uploaded Document',
        imageUrl: base64String
      };

      setRecords(prev => [newRecord, ...prev]);
      setSelectedRecord(newRecord);
      setIsAnalyzing(true);

      try {
        const analysis = await analyzeHealthDocument(base64Data, file.type);
        setRecords(prev => prev.map(r => r.id === newRecord.id ? { ...r, analysis } : r));
        setSelectedRecord(prev => prev?.id === newRecord.id ? { ...prev, analysis } : prev);
      } catch (error) {
        const errorMsg = "Failed to analyze document. Please try a clearer image.";
        setRecords(prev => prev.map(r => r.id === newRecord.id ? { ...r, analysis: errorMsg } : r));
        setSelectedRecord(prev => prev?.id === newRecord.id ? { ...prev, analysis: errorMsg } : prev);
      } finally {
        setIsAnalyzing(false);
      }
    };
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Helper to render markdown text
  const renderAnalysis = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h1 key={i} className="text-xl font-bold text-slate-800 mt-4 mb-2">{line.replace('# ', '')}</h1>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-lg font-bold text-slate-800 mt-3 mb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-md font-semibold text-slate-800 mt-2 mb-1">{line.replace('### ', '')}</h3>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-slate-600 mb-1">{line.replace('- ', '')}</li>;
      if (line.match(/^\d\./)) return <div key={i} className="font-semibold text-blue-800 mt-3 mb-1">{line}</div>;
      
      // Bold handling
      const parts = line.split('**');
      return (
        <p key={i} className="mb-2 text-slate-600 leading-relaxed">
          {parts.map((part, index) => index % 2 === 1 ? <strong key={index} className="text-slate-800 font-semibold">{part}</strong> : part)}
        </p>
      );
    });
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6 animate-fade-in">
      
      {/* Left Panel: Upload & History */}
      <div className="w-full lg:w-1/3 flex flex-col gap-6">
        
        {/* Upload Zone */}
        <div 
          className={`bg-white p-8 rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer relative overflow-hidden group ${
            dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={onButtonClick}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            className="hidden" 
            accept="image/*"
            onChange={handleChange}
          />
          <div className="bg-blue-100 text-blue-600 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
            <Upload size={24} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Upload Record</h3>
          <p className="text-sm text-slate-500 mt-2 px-4">
            Drag & drop or click to upload report photos. AI will analyze them instantly.
          </p>
          <div className="mt-4 flex gap-2 text-xs text-slate-400">
            <span className="bg-slate-100 px-2 py-1 rounded">JPG</span>
            <span className="bg-slate-100 px-2 py-1 rounded">PNG</span>
          </div>
        </div>

        {/* Recent Records List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 flex-1 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Recent Records</h3>
          </div>
          <div className="overflow-y-auto flex-1 p-3 space-y-2">
            {records.map(record => (
              <div 
                key={record.id}
                onClick={() => setSelectedRecord(record)}
                className={`p-3 rounded-xl flex items-center gap-3 cursor-pointer transition-all ${
                  selectedRecord?.id === record.id 
                    ? 'bg-blue-50 border border-blue-200' 
                    : 'hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className={`p-2.5 rounded-lg ${selectedRecord?.id === record.id ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                  <FileText size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-semibold truncate ${selectedRecord?.id === record.id ? 'text-blue-900' : 'text-slate-700'}`}>
                    {record.name}
                  </h4>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-xs text-slate-500">{record.type}</span>
                    <span className="text-[10px] text-slate-400">{record.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel: AI Analysis View */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col relative">
        {selectedRecord ? (
          <>
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
              <div className="flex items-center gap-4">
                 {selectedRecord.imageUrl ? (
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 relative group">
                        <img src={selectedRecord.imageUrl} alt="Record Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center text-white">
                            <FileImage size={20} />
                        </div>
                    </div>
                 ) : (
                    <div className="w-16 h-16 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                        <FileText size={32} />
                    </div>
                 )}
                 <div>
                    <h2 className="text-xl font-bold text-slate-800">{selectedRecord.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-slate-500">Uploaded on {selectedRecord.date}</span>
                        {isAnalyzing ? (
                            <span className="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                                <Loader2 size={10} className="animate-spin" /> Analyzing
                            </span>
                        ) : (
                            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                <Check size={10} /> Analyzed
                            </span>
                        )}
                    </div>
                 </div>
              </div>
              <Shield className="text-slate-300" size={24} />
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-8">
                {isAnalyzing ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-80">
                        <div className="relative">
                            <Brain size={64} className="text-blue-200 animate-pulse" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 size={24} className="animate-spin text-blue-600" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mt-6">Analyzing Document</h3>
                        <p className="text-slate-500 max-w-xs mt-2">Dr. Nova is reading your report to extract vital information and simplified insights...</p>
                    </div>
                ) : (
                    <div className="max-w-3xl mx-auto">
                        <div className="flex items-center gap-2 mb-6 text-blue-600">
                            <Brain size={20} />
                            <span className="text-sm font-bold uppercase tracking-wider">AI Insight Report</span>
                        </div>
                        
                        <div className="prose prose-slate prose-blue max-w-none">
                            {renderAnalysis(selectedRecord.analysis || "No analysis available for this document.")}
                        </div>

                        <div className="mt-8 bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
                            <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
                            <p className="text-sm text-amber-800 leading-relaxed">
                                <strong>Disclaimer:</strong> This analysis is generated by AI for informational purposes only. It may contain errors and should not be treated as a medical diagnosis. Always review the original document and consult your doctor.
                            </p>
                        </div>
                    </div>
                )}
            </div>
          </>
        ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <FileText size={64} className="mb-4 opacity-20" />
                <p>Select a record or upload a new one to view details</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default HealthRecords;