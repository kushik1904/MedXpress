import React from 'react';
import Logo from './Logo';
import { Activity, Heart, Sparkles, Zap, ShieldCheck, Stethoscope, Dna } from 'lucide-react';

interface WelcomeAnimationProps {
  username?: string;
}

const WelcomeAnimation: React.FC<WelcomeAnimationProps> = ({ username = "Alex" }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center animate-welcome overflow-hidden bg-gradient-to-br from-[#0f766e] via-[#0ea5e9] to-[#4338ca] text-white">
      {/* 1. Animated Background Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-400/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[700px] h-[700px] bg-purple-500/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-blue-400/20 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* 2. Floating Pattern Overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
         <Activity className="absolute top-[15%] left-[10%] w-16 h-16 animate-float text-emerald-200" />
         <Heart className="absolute bottom-[20%] left-[15%] w-20 h-20 animate-float-delayed text-pink-300" />
         <Dna className="absolute top-[25%] right-[15%] w-24 h-24 animate-spin-slow text-blue-200 opacity-50" />
         <ShieldCheck className="absolute bottom-[10%] right-[25%] w-14 h-14 animate-float text-indigo-200" />
         <Stethoscope className="absolute top-[10%] right-[40%] w-12 h-12 animate-float-delayed text-teal-200" />
         <Sparkles className="absolute top-[50%] left-[5%] w-8 h-8 animate-pulse text-yellow-200" />
         <Zap className="absolute bottom-[40%] right-[5%] w-10 h-10 animate-bounce text-amber-300" />
      </div>

      {/* 3. Main Content Card */}
      <div className="relative z-10 flex flex-col items-center p-8 max-w-4xl text-center">
        
        {/* Glowing Logo Container */}
        <div className="mb-12 relative group">
           <div className="absolute inset-0 bg-white/30 blur-3xl rounded-full scale-150 animate-pulse"></div>
           <div className="relative bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl transform transition-transform duration-[2s] hover:scale-105 hover:rotate-2">
              <Logo className="w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl" />
           </div>
        </div>
        
        {/* Animated Typography */}
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-lg">
          Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-400 relative inline-block">
             {username}
             <Sparkles className="absolute -top-6 -right-8 text-yellow-300 w-8 h-8 animate-bounce" fill="currentColor" />
          </span>
        </h1>
        
        <p className="text-blue-50 text-xl md:text-2xl font-light max-w-2xl leading-relaxed drop-shadow-md">
           Your personalized health journey begins now.
        </p>
        
        <div className="mt-6 flex gap-3 text-sm font-bold tracking-widest uppercase text-white/80">
           <span>Secure</span> • <span>Intelligent</span> • <span>Caring</span>
        </div>

        {/* Loading Indicator */}
        <div className="mt-16 flex gap-3">
            <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeAnimation;