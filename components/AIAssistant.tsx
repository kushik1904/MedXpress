
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User as UserIcon, Loader2, Sparkles, RefreshCw, Mic, Phone, X, Volume2, Wifi } from 'lucide-react';
import { createChatSession, sendMessage } from '../services/geminiService';
import { ChatMessage } from '../types';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";

// --- Audio Helper Functions ---

function base64ToUint8Array(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function arrayBufferToBase64(buffer: ArrayBuffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

const AIAssistant: React.FC = () => {
  // Text Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: "**Hello! I'm Dr. Nova.** 👋\n\nI'm your AI health assistant. I can help you understand your symptoms, explain medical terms, or guide you through the platform. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Voice Mode State
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<'inactive' | 'connecting' | 'active' | 'error'>('inactive');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Refs
  const chatSessionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Live API Refs
  const liveSessionRef = useRef<any>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const audioQueueRef = useRef<AudioBufferSourceNode[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);

  // Initialize Text Chat
  useEffect(() => {
    chatSessionRef.current = createChatSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // --- Text Chat Handlers ---

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessage(chatSessionRef.current, userMsg.text);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    chatSessionRef.current = createChatSession();
    setMessages([
        {
          id: '1',
          role: 'model',
          text: "**Hello! I'm Dr. Nova.** 👋\n\nI'm your AI health assistant. I can help you understand your symptoms, explain medical terms, or guide you through the platform. How can I help you today?",
          timestamp: new Date()
        }
    ]);
  };

  // --- Voice Mode Handlers ---

  const startVoiceSession = async () => {
    try {
      setVoiceStatus('connecting');
      setErrorMsg('');

      // 1. Setup Audio Contexts
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      
      // Input: 16kHz for Gemini
      const inputCtx = new AudioContextClass({ sampleRate: 16000 });
      inputAudioContextRef.current = inputCtx;
      
      // Output: 24kHz for playback (standard for Gemini output)
      const outputCtx = new AudioContextClass({ sampleRate: 24000 });
      outputAudioContextRef.current = outputCtx;

      // 2. Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // 3. Connect to Gemini Live API
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      // We use a promise wrapper to ensure we only send data when connected
      let resolveSession: (value: any) => void;
      const sessionPromise = new Promise(resolve => { resolveSession = resolve; });

      const session = await ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: 'You are Dr. Nova, a professional and empathetic AI medical assistant. Keep your responses concise and conversational. Do not use markdown formatting in speech. Always clarify you are an AI.',
        },
        callbacks: {
          onopen: () => {
            console.log('Voice session opened');
            setVoiceStatus('active');
            resolveSession(session);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              setIsSpeaking(true);
              const ctx = outputAudioContextRef.current;
              
              // Ensure time cursor is valid
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);

              // Decode PCM
              const audioData = base64ToUint8Array(base64Audio);
              const dataInt16 = new Int16Array(audioData.buffer);
              const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
              const channelData = buffer.getChannelData(0);
              for (let i = 0; i < dataInt16.length; i++) {
                channelData[i] = dataInt16[i] / 32768.0;
              }

              // Schedule Playback
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.start(nextStartTimeRef.current);
              
              nextStartTimeRef.current += buffer.duration;
              audioQueueRef.current.push(source);

              source.onended = () => {
                // Simple check: if queue is empty or near end, we stopped speaking
                if (ctx.currentTime >= nextStartTimeRef.current - 0.1) {
                   setIsSpeaking(false);
                }
              };
            }

            // Handle Interruption
            if (message.serverContent?.interrupted) {
              console.log('Interrupted');
              audioQueueRef.current.forEach(src => src.stop());
              audioQueueRef.current = [];
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
            }
          },
          onclose: () => {
             console.log('Voice session closed');
             stopVoiceSession();
          },
          onerror: (err) => {
             console.error('Voice session error:', err);
             setVoiceStatus('error');
             setErrorMsg('Connection failed. Please try again.');
          }
        }
      });
      
      liveSessionRef.current = session;

      // 4. Start Streaming Audio Input
      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      
      processor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        
        // Convert Float32 to Int16 PCM
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 32767;
        }
        
        // Send to model
        const base64Data = arrayBufferToBase64(pcmData.buffer);
        
        sessionPromise.then((s: any) => {
             s.sendRealtimeInput({
                media: {
                    mimeType: 'audio/pcm;rate=16000',
                    data: base64Data
                }
             });
        });
      };

      source.connect(processor);
      processor.connect(inputCtx.destination);
      
      sourceNodeRef.current = source;
      processorRef.current = processor;

    } catch (err) {
      console.error("Failed to start voice session:", err);
      setVoiceStatus('error');
      setErrorMsg('Could not access microphone or connect.');
    }
  };

  const stopVoiceSession = () => {
    // Stop Microphone
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    // Disconnect Audio Nodes
    if (processorRef.current && sourceNodeRef.current) {
        sourceNodeRef.current.disconnect();
        processorRef.current.disconnect();
    }

    // Close Audio Contexts
    if (inputAudioContextRef.current) inputAudioContextRef.current.close();
    if (outputAudioContextRef.current) outputAudioContextRef.current.close();

    // Close Live Session - Note: SDK might not expose a clean close method on the session object directly in all versions, 
    // but stopping the stream essentially kills the loop. 
    // Ideally we would call liveSessionRef.current.close() if available.
    
    setVoiceStatus('inactive');
    setIsSpeaking(false);
    setIsVoiceMode(false);
  };

  // Helper to render markdown-like bold text
  const renderText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <p key={i} className={`min-h-[1.2em] ${i > 0 ? 'mt-2' : ''}`}>
        {line.split('**').map((part, index) => 
          index % 2 === 1 ? <strong key={index} className="font-semibold text-slate-900">{part}</strong> : part
        )}
      </p>
    ));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden relative">
      
      {/* Voice Mode Overlay */}
      {isVoiceMode && (
        <div className="absolute inset-0 z-50 bg-gradient-to-br from-blue-600 to-indigo-800 flex flex-col items-center justify-between p-8 text-white animate-fade-in">
           
           {/* Header */}
           <div className="w-full flex justify-between items-center">
             <div className="flex items-center gap-2 opacity-80">
               <Wifi size={18} />
               <span className="text-sm font-medium tracking-wide">LIVE CONNECTION</span>
             </div>
             <button 
                onClick={stopVoiceSession}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition"
             >
                <X size={24} />
             </button>
           </div>

           {/* Main Visualizer */}
           <div className="flex flex-col items-center justify-center flex-1 w-full">
              {voiceStatus === 'connecting' && (
                  <div className="flex flex-col items-center gap-4">
                      <Loader2 size={48} className="animate-spin opacity-80" />
                      <p className="text-xl font-light">Connecting to Dr. Nova...</p>
                  </div>
              )}

              {voiceStatus === 'error' && (
                  <div className="flex flex-col items-center gap-4 text-center">
                      <div className="bg-red-500/20 p-4 rounded-full text-red-200">
                          <X size={48} />
                      </div>
                      <p className="text-xl font-medium">{errorMsg}</p>
                      <button 
                        onClick={() => { setVoiceStatus('inactive'); startVoiceSession(); }}
                        className="mt-4 px-6 py-2 bg-white text-blue-900 rounded-full font-bold hover:bg-blue-50 transition"
                      >
                        Try Again
                      </button>
                  </div>
              )}

              {voiceStatus === 'active' && (
                  <div className="relative flex items-center justify-center">
                      {/* Pulsing Circles */}
                      <div className={`absolute w-64 h-64 bg-white/5 rounded-full blur-2xl transition-all duration-500 ${isSpeaking ? 'scale-150 opacity-40' : 'scale-100 opacity-20'}`}></div>
                      <div className={`absolute w-48 h-48 bg-blue-400/20 rounded-full blur-xl transition-all duration-300 ${isSpeaking ? 'scale-125 opacity-60' : 'scale-100 opacity-30'}`}></div>
                      
                      {/* Center Avatar */}
                      <div className={`relative z-10 w-32 h-32 rounded-full bg-white flex items-center justify-center shadow-2xl transition-transform duration-300 ${isSpeaking ? 'scale-105' : 'scale-100'}`}>
                         <Bot size={48} className="text-blue-600" />
                      </div>

                      {/* Status Text */}
                      <div className="absolute -bottom-16 text-center">
                          <p className="text-2xl font-semibold mb-1">Dr. Nova</p>
                          <p className="text-blue-200 text-sm flex items-center justify-center gap-2">
                             {isSpeaking ? (
                               <>
                                 <Volume2 size={14} className="animate-pulse" /> Speaking...
                               </>
                             ) : (
                               <>
                                 <Mic size={14} /> Listening...
                               </>
                             )}
                          </p>
                      </div>
                  </div>
              )}
           </div>

           {/* Controls */}
           <div className="w-full flex justify-center gap-6 pb-8">
               <button className="p-4 rounded-full bg-white/10 hover:bg-white/20 transition backdrop-blur-md">
                   <Mic size={24} />
               </button>
               <button 
                  onClick={stopVoiceSession}
                  className="p-4 rounded-full bg-red-500 hover:bg-red-600 transition shadow-lg shadow-red-500/30 px-8 flex items-center gap-2 font-bold"
               >
                   <Phone size={24} fill="currentColor" />
                   End Call
               </button>
           </div>
        </div>
      )}

      {/* Header */}
      <div className="p-5 border-b border-slate-100 bg-white flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-blue-500 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-blue-200">
            <Bot className="text-white" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              Dr. Nova AI
              <span className="bg-blue-100 text-blue-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Beta</span>
            </h2>
            <p className="text-xs text-slate-500">Always here to help you</p>
          </div>
        </div>
        
        <div className="flex gap-2">
             <button 
                onClick={() => { setIsVoiceMode(true); startVoiceSession(); }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full font-medium text-sm hover:bg-blue-700 transition shadow-md shadow-blue-200"
             >
                <Phone size={16} fill="currentColor" />
                <span>Voice Call</span>
             </button>
             <button onClick={handleReset} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition" title="Reset Chat">
                <RefreshCw size={18} />
            </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'user' ? 'bg-slate-200' : 'bg-white border border-blue-100 shadow-sm'
            }`}>
              {msg.role === 'user' ? <UserIcon size={20} className="text-slate-500" /> : <Sparkles size={20} className="text-blue-500" />}
            </div>
            
            <div className={`max-w-[75%] px-5 py-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white border border-slate-100 text-slate-600 rounded-tl-none'
            }`}>
              {renderText(msg.text)}
              <span className={`text-[10px] mt-2 block opacity-60 ${msg.role === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <Sparkles size={20} className="text-blue-500" />
                </div>
                <div className="bg-white border border-slate-100 px-5 py-4 rounded-2xl rounded-tl-none shadow-sm">
                    <Loader2 className="animate-spin text-blue-500" size={20} />
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Dr. Nova about your symptoms..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-4 pr-14 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition resize-none h-16"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`absolute right-2 top-2 p-2.5 rounded-xl transition-all duration-200 ${
              input.trim() && !isLoading
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-2">
            AI can make mistakes. Please verify important medical information with a doctor.
        </p>
      </div>
    </div>
  );
};

export default AIAssistant;
