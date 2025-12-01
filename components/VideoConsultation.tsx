
import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Settings, ShieldCheck, MoreVertical, Wifi, AlertTriangle, Loader2 } from 'lucide-react';

interface VideoConsultationProps {
  onEndCall: () => void;
  doctor?: {
    name: string;
    image: string;
    specialty?: string;
  };
}

const VideoConsultation: React.FC<VideoConsultationProps> = ({ 
  onEndCall, 
  doctor = { 
    name: "Dr. Sarah Jenkins", 
    image: "https://picsum.photos/id/64/1200/800",
    specialty: "Cardiologist"
  } 
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [duration, setDuration] = useState(0);
  const [connectionQuality, setConnectionQuality] = useState(3); // 3: Good, 2: Fair, 1: Poor
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setDuration(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate connection quality fluctuations
  useEffect(() => {
    const qualityInterval = setInterval(() => {
      // 80% chance of good connection, 15% fair, 5% poor
      const rand = Math.random();
      let newQuality = 3;
      if (rand > 0.95) newQuality = 1;
      else if (rand > 0.8) newQuality = 2;
      
      setConnectionQuality(newQuality);
      setShowWarning(newQuality === 1);
    }, 4000);

    return () => clearInterval(qualityInterval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSignalColor = () => {
    if (connectionQuality === 3) return 'bg-emerald-400';
    if (connectionQuality === 2) return 'bg-yellow-400';
    return 'bg-red-400';
  };

  return (
    <div className="h-[calc(100vh-8rem)] bg-slate-900 rounded-3xl overflow-hidden relative flex flex-col shadow-2xl animate-fade-in">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg">
             <ShieldCheck className="text-emerald-400" size={20} />
          </div>
          <div>
            <h3 className="text-white font-semibold">{doctor.name}</h3>
            <div className="flex items-center gap-3">
              <p className="text-emerald-400 text-xs flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Encrypted Connection
              </p>
              <div className="w-px h-3 bg-white/20"></div>
              {/* Signal Strength Indicator */}
              <div className="flex items-end gap-0.5 h-3" title={`Signal Strength: ${['Poor', 'Fair', 'Good'][connectionQuality - 1]}`}>
                 <div className={`w-1 rounded-[1px] h-1.5 transition-colors duration-300 ${connectionQuality >= 1 ? getSignalColor() : 'bg-white/20'}`}></div>
                 <div className={`w-1 rounded-[1px] h-2 transition-colors duration-300 ${connectionQuality >= 2 ? getSignalColor() : 'bg-white/20'}`}></div>
                 <div className={`w-1 rounded-[1px] h-3 transition-colors duration-300 ${connectionQuality >= 3 ? getSignalColor() : 'bg-white/20'}`}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full text-white font-mono text-sm border border-white/5">
          {formatTime(duration)}
        </div>
      </div>

      {/* Connection Warning Overlay */}
      {showWarning && (
        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 z-40 bg-red-500/90 backdrop-blur-md text-white px-5 py-2 rounded-full shadow-lg flex items-center gap-2 animate-pulse transition-all">
            <AlertTriangle size={18} />
            <span className="text-sm font-medium">Unstable Connection</span>
        </div>
      )}

      {/* Main Video Area (Doctor) */}
      <div className="flex-1 relative bg-slate-800">
        <img 
          src={doctor.image} 
          alt={doctor.name} 
          className={`w-full h-full object-cover transition-all duration-700 ${connectionQuality === 1 ? 'blur-md opacity-50' : 'opacity-90'}`}
        />
        
        {/* Reconnecting Spinner */}
        {connectionQuality === 1 && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="bg-black/40 backdrop-blur-sm p-4 rounded-2xl flex flex-col items-center text-white">
                    <Loader2 className="animate-spin mb-2" size={32} />
                    <span className="text-sm font-medium">Reconnecting video...</span>
                </div>
            </div>
        )}

        {/* Floating Self View (Patient) */}
        <div className="absolute top-20 right-6 w-32 md:w-48 aspect-[3/4] bg-slate-700 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl z-20">
          {isVideoOff ? (
            <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
              <VideoOff size={24} />
            </div>
          ) : (
            <img 
              src="https://picsum.photos/id/91/400/600" 
              alt="You" 
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-black/40 backdrop-blur-xl px-6 py-4 rounded-3xl border border-white/10 z-20 hover:bg-black/50 transition-colors">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`p-4 rounded-full transition ${isMuted ? 'bg-red-500 text-white' : 'bg-slate-700/50 text-white hover:bg-slate-600'}`}
        >
          {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
        </button>

        <button 
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`p-4 rounded-full transition ${isVideoOff ? 'bg-red-500 text-white' : 'bg-slate-700/50 text-white hover:bg-slate-600'}`}
        >
          {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
        </button>

        <button 
          onClick={onEndCall}
          className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 transition shadow-lg shadow-red-500/30 mx-2 hover:scale-105"
        >
          <PhoneOff size={28} />
        </button>

        <button 
          onClick={() => setShowChat(!showChat)}
          className={`p-4 rounded-full transition ${showChat ? 'bg-blue-600 text-white' : 'bg-slate-700/50 text-white hover:bg-slate-600'}`}
        >
          <MessageSquare size={24} />
        </button>

        <button className="hidden md:block p-4 rounded-full bg-slate-700/50 text-white hover:bg-slate-600 transition">
          <Settings size={24} />
        </button>
      </div>

      {/* Side Chat Panel (Conditional) */}
      {showChat && (
        <div className="absolute top-0 bottom-0 right-0 w-80 bg-white/95 backdrop-blur-xl z-30 flex flex-col shadow-2xl animate-slide-in-right">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800">In-Call Chat</h3>
            <button onClick={() => setShowChat(false)} className="text-slate-400 hover:text-slate-600">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            <div className="bg-blue-50 p-3 rounded-2xl rounded-tl-none self-start max-w-[80%]">
              <p className="text-sm text-blue-900">Hello Alex, I can see you clearly. How have you been feeling since our last visit?</p>
              <span className="text-[10px] text-blue-400 mt-1 block">10:02 AM</span>
            </div>
            <div className="bg-slate-100 p-3 rounded-2xl rounded-tr-none self-end ml-auto max-w-[80%]">
              <p className="text-sm text-slate-800">Much better, thanks. The medication seems to be working.</p>
              <span className="text-[10px] text-slate-400 mt-1 block">10:03 AM</span>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100">
            <input 
              type="text" 
              placeholder="Type a message..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoConsultation;
