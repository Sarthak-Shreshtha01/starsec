"use client"

import { ArrowUpRight, Shield, Terminal, Lock, Eye, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

/**
 * Modern Cybersecurity Hero with HackSecure vibe
 */
export default function Hero2() {
  const [glitchText, setGlitchText] = useState('');
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  
  const commands = [
    '> Initializing security protocols...',
    '> Scanning network vulnerabilities...',
    '> AI detection: ACTIVE',
    '> Threat level: SECURE',
    '> Systems operational ✓'
  ];

  useEffect(() => {
    // Terminal animation
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < commands.length) {
        setTerminalLines(prev => [...prev, commands[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    // Glitch effect on title
    const glitchInterval = setInterval(() => {
      const glitchChars = '!<>-_\\/[]{}—=+*^?#________';
      setGlitchText(glitchChars[Math.floor(Math.random() * glitchChars.length)]);
      setTimeout(() => setGlitchText(''), 50);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(glitchInterval);
    };
  }, []);

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 overflow-hidden">
      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,#0ff,#0ff_1px,transparent_1px,transparent_2px)]"></div>
        <div className="absolute inset-0 animate-[scan_8s_linear_infinite] bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent h-32"></div>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column - Content */}
        <div className="relative">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-full px-5 py-2.5 mb-8 animate-[slideDown_0.6s_ease-out] shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <div className="relative flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
              <span className="text-sm text-green-400 font-mono font-semibold tracking-wider">SYSTEMS_SECURE</span>
            </div>
          </div>

          {/* Main Title with glitch */}
          <div className="mb-6">
            <h1 className="text-white font-black leading-[0.95] tracking-tight">
              <span className="block text-6xl lg:text-8xl animate-[slideUp_0.8s_ease-out] relative">
                Start Seeing
                {/* {glitchText && (
                  <span className="absolute -right-8 top-0 text-cyan-400 opacity-70 animate-[glitch_0.1s_linear]">
                    {glitchText}
                  </span>
                )} */}
              </span>
              <span className="block text-6xl lg:text-8xl mt-2 relative animate-[slideUp_0.8s_ease-out_0.15s_both]">
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-cyan-400 via-green-400 to-cyan-400 bg-clip-text text-transparent animate-[shimmer_3s_linear_infinite] bg-[length:200%_100%]">
                    Stop Guessing
                  </span>
                  <span className="absolute inset-0 blur-xl bg-gradient-to-r from-cyan-400 via-green-400 to-cyan-400 opacity-50"></span>
                </span>
                <span className="text-cyan-400 animate-[blink_1s_step-end_infinite]">_</span>
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-gray-300 text-lg lg:text-xl mb-10 leading-relaxed animate-[fadeIn_1s_ease-out_0.4s_both] font-light">
            <span className="text-cyan-400 font-mono font-semibold">AI-Powered</span> observability meets 
            <span className="text-green-400 font-mono font-semibold"> next-gen security</span>. 
            Monitor, detect, and neutralize threats before they happen.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-[fadeIn_1s_ease-out_0.6s_both]">
            {/* Primary CTA */}
            <a
              href="#performance"
              className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-green-500 text-black font-bold px-8 py-5 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] flex items-center justify-between"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 flex items-center gap-3">
                <Zap className="w-5 h-5" />
                <div>
                  <div className="text-lg">Deploy Security</div>
                  <div className="text-xs opacity-80 font-normal">Real-time monitoring</div>
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 relative z-10 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#solutions"
              className="group relative overflow-hidden bg-black/40 backdrop-blur-xl border-2 border-cyan-500/50 hover:border-cyan-400 text-white font-bold px-8 py-5 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(6,182,212,0.3)] flex items-center justify-between"
            >
              <div className="relative z-10 flex items-center gap-3">
                <Eye className="w-5 h-5 text-cyan-400" />
                <div>
                  <div className="text-lg">View Arsenal</div>
                  <div className="text-xs opacity-70 font-normal">Our solutions</div>
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 relative z-10 text-cyan-400 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Security Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 animate-[fadeIn_1s_ease-out_0.8s_both]">
            {[
              { value: '99.9%', label: 'Uptime', icon: Shield },
              { value: '< 1ms', label: 'Response', icon: Zap },
              { value: '24/7', label: 'Protection', icon: Lock }
            ].map((stat, i) => (
              <div key={i} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-green-500/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                <div className="relative bg-black/60 backdrop-blur-sm border border-cyan-500/30 rounded-lg p-4 hover:border-cyan-400/50 transition-all duration-300">
                  <stat.icon className="w-5 h-5 text-cyan-400 mb-2" />
                  <div className="text-2xl font-bold text-white font-mono">{stat.value}</div>
                  <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Terminal/Visualization */}
        <div className="hidden lg:block relative h-[600px] animate-[fadeIn_1s_ease-out_0.8s_both]">
          {/* Terminal Window */}
          <div className="absolute top-0 left-0 right-0 bg-black/80 backdrop-blur-xl border border-cyan-500/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.3)]">
            {/* Terminal Header */}
            <div className="bg-gradient-to-r from-cyan-950/50 to-green-950/50 border-b border-cyan-500/30 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-xs text-cyan-400 font-mono ml-4 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                security_monitor.exe
              </span>
            </div>

            {/* Terminal Content */}
            <div className="p-6 font-mono text-sm space-y-2 min-h-[200px]">
              {terminalLines.map((line, i) => (
                <div key={i} className="flex items-start gap-2 animate-[fadeIn_0.3s_ease-out]">
                  <span className="text-green-400">{line}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
                <span>█</span>
              </div>
            </div>
          </div>

          {/* Hexagon Grid */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{
                  transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-120px)`,
                }}
              >
                <div className="w-20 h-20 border-2 border-cyan-500/30 rotate-45 animate-[pulse_3s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              </div>
            ))}
            
            {/* Center Shield */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-green-500 blur-3xl opacity-30 animate-pulse"></div>
                <Shield className="relative w-24 h-24 text-cyan-400 drop-shadow-[0_0_30px_rgba(6,182,212,1)]" strokeWidth={1.5} />
                <Lock className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-green-400 drop-shadow-[0_0_20px_rgba(74,222,128,1)] animate-pulse" />
              </div>
            </div>
          </div>

          {/* Data Nodes */}
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 180;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <div
                key={i}
                className="absolute w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(6,182,212,1)] animate-[pulse_2s_ease-in-out_infinite]"
                style={{
                  top: `calc(50% + ${y}px)`,
                  left: `calc(50% + ${x}px)`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }

        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(800%); }
        }

        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
      `}</style>
    </div>
  );
}