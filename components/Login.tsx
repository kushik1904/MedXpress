
import React, { useState } from 'react';
import { Activity, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import Logo from './Logo';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('alex.morgan@medixpress.com');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col md:flex-row animate-fade-in min-h-[600px] border border-white/20">
        
        {/* Left Side - Visual / Branding */}
        <div className="md:w-1/2 bg-blue-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-[-20%] left-[-20%] w-96 h-96 rounded-full bg-white blur-3xl"></div>
             <div className="absolute bottom-[-20%] right-[-20%] w-96 h-96 rounded-full bg-emerald-400 blur-3xl"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex flex-col items-start gap-6 mb-8">
              <div className="bg-white p-6 rounded-[2rem] shadow-2xl shadow-blue-900/50 transform hover:scale-105 transition-transform duration-500">
                <Logo className="w-24 h-24" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-4 leading-tight">Your Health,<br/>Reimagined.</h2>
            <p className="text-blue-100 text-lg leading-relaxed opacity-90">
              Experience the future of telemedicine with secure consultations, AI assistance, and comprehensive health tracking.
            </p>
          </div>

          <div className="relative z-10 mt-12 space-y-4">
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 transform transition hover:scale-105 duration-300">
               <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-300">
                 <Activity size={24} />
               </div>
               <div>
                 <p className="font-semibold text-white">Real-time Vitals</p>
                 <p className="text-sm text-blue-200">24/7 Health Monitoring</p>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white/50 backdrop-blur-sm">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-800">Welcome Back</h3>
            <p className="text-slate-500 mt-2">Please sign in to access your patient portal.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-800 font-medium placeholder:text-slate-400"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-800 font-medium placeholder:text-slate-400"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" defaultChecked />
                <span className="text-sm text-slate-500 group-hover:text-slate-700 transition">Remember me</span>
              </label>
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all transform active:scale-[0.98] shadow-lg shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Secure Sign In...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 text-sm">
            Don't have an account? <a href="#" className="text-blue-600 font-bold hover:underline hover:text-blue-700">Sign up for free</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
