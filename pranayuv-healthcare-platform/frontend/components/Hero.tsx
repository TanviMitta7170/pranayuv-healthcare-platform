
import React, { useState, useEffect } from 'react';
import { ArrowRight, Activity, Zap, Heart, Bell, Fingerprint } from 'lucide-react';
import { apiService } from '../services/apiService';
import { HomeContent } from '../types';

const Hero: React.FC = () => {
  const [heroData, setHeroData] = useState<HomeContent | null>(null);

  useEffect(() => {
    // Fetch HERO content from the new Spring Boot HomeContentController
    apiService.getHomeByType('HERO').then(data => {
      if (data && data.length > 0) {
        setHeroData(data[0]);
      }
    });
  }, []);

  // Use API data or fallback to the provided high-quality defaults
  const title = heroData?.title || "Health Evolution Simplified.";
  const description = heroData?.description || "Pranayuv merges human biology with advanced machine intelligence. We don't just track vitals; we predict wellness outcomes in real-time.";

  return (
    <section className="relative pt-14 pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Immersive Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-100/40 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-teal-50/50 rounded-full blur-[120px]" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left: Dynamic Content */}
          <div className="lg:w-5/12 text-center lg:text-left">
            <div className="inline-flex items-center bg-white px-5 py-2 rounded-2xl border border-slate-100 shadow-sm mb-8 animate-badge">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-500">
                Industry Leading IoT Diagnostics
              </span>
            </div>

            <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.9] mb-8 tracking-tight" 
                dangerouslySetInnerHTML={{ __html: title.replace('Evolution', '<span class="text-teal-500">Evolution</span>') }}>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {description}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#contact" className="w-full sm:w-auto px-10 py-5 bg-teal-500 text-white rounded-2xl font-bold shadow-2xl shadow-teal-400/30 hover:bg-teal-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group">
                Get Early Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#about" className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all text-center">
                Explore Technology
              </a>
            </div>
          </div>

          {/* Right: Dynamic Healthcare Ecosystem Visualization */}
          <div className="lg:w-7/12 relative h-[500px] lg:h-[650px] w-full flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Rotating Concentric Orbits */}
              <div className="absolute w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] border border-teal-100 rounded-full animate-[spin_15s_linear_infinite]">
                <div className="absolute -top-2 left-1/2 w-4 h-4 bg-teal-400 rounded-full shadow-[0_0_15px_#3b82f6]"></div>
              </div>
              <div className="absolute w-[220px] h-[220px] lg:w-[320px] lg:h-[320px] border border-dashed border-slate-200 rounded-full animate-[spin_10s_linear_infinite_reverse]">
                <div className="absolute -bottom-1 left-1/2 w-3 h-3 bg-teal-400 rounded-full shadow-[0_0_15px_#2dd4bf]"></div>
              </div>

              {/* Central Core Node */}
              <div className="relative z-20 w-32 h-32 lg:w-48 lg:h-48 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center border border-slate-50 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-teal-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-2 animate-pulse">
                    <Heart className="w-8 h-8 text-teal-500 fill-teal-500/10" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Core-AI</span>
                </div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
              </div>

              {/* Floating Data Modules */}
              <div className="absolute top-10 right-4 lg:right-20 z-30 animate-float">
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-xl border border-white/50 w-44">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 bg-red-50 text-red-500 rounded-lg"><Activity className="w-4 h-4" /></div>
                    <span className="text-[10px] font-black text-red-500 bg-red-50 px-2 py-0.5 rounded-full">LIVE</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-2xl font-black text-slate-900">74</span>
                    <span className="text-xs text-slate-400 ml-1 font-bold">BPM</span>
                  </div>
                  <div className="flex items-end gap-0.5 h-8">
                    {[3,6,4,8,5,9,4,7,5,8].map(
                      (h, i) => (
                      <div key={i} className="flex-1 bg-red-100 rounded-t-sm animate-height" style={{ height: `${h * 10}%`, animationDelay: `${i * 0.1}s` }}></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute bottom-20 left-4 lg:left-10 z-30 animate-float" style={{ animationDelay: '1s' }}>
                <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-xl border border-white/50 w-44">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 bg-teal-50 text-teal-500 rounded-lg"><Zap className="w-4 h-4" /></div>
                    <Fingerprint className="w-4 h-4 text-slate-300" />
                  </div>
                  <div className="mb-1">
                    <span className="text-2xl font-black text-slate-900">Optimal</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-teal-500 h-full w-[85%] rounded-full animate-progress"></div>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tighter">System Energy Index</p>
                </div>
              </div>

              <div className="absolute top-1/2 -right-4 lg:right-0 transform -translate-y-1/2 z-30 animate-float" style={{ animationDelay: '2s' }}>
                <div className="bg-slate-900 p-4 rounded-2xl shadow-2xl flex items-center gap-4 text-white min-w-[200px]">
                  <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center animate-bounce">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Wellness Alert</p>
                    <p className="text-[10px] text-slate-400">Hydration target reached</p>
                  </div>
                </div>
              </div>

              <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 600 600">
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#2dd4bf" />
                  </linearGradient>
                </defs>
                <path d="M100,200 Q300,50 500,200" fill="none" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="5,5" className="animate-dash" />
                <path d="M50,400 Q300,550 550,400" fill="none" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="5,5" className="animate-dash" style={{ animationDirection: 'reverse' }} />
                <circle cx="100" cy="200" r="3" fill="#3b82f6" className="animate-pulse" />
                <circle cx="500" cy="200" r="3" fill="#3b82f6" />
                <circle cx="50" cy="400" r="3" fill="#2dd4bf" />
                <circle cx="550" cy="400" r="3" fill="#2dd4bf" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(1deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes height {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.4); }
        }
        .animate-height {
          animation: height 2s ease-in-out infinite;
          transform-origin: bottom;
        }
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 85%; }
        }
        .animate-progress {
          animation: progress 2s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }
        .animate-dash {
          animation: dash 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes badgeIn {
          0% { opacity: 0; transform: translateY(10px) scale(0.98); }
          60% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 1; }
        }
        @keyframes badgeGlow {
          0%, 100% { box-shadow: 0 0 0 rgba(59, 130, 246, 0); }
          50% { box-shadow: 0 0 25px rgba(59, 130, 246, 0.12); }
        }
        .animate-badge {
          animation: badgeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both, badgeGlow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
