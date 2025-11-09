"use client"

// 1. Import useState and useEffect
import { ArrowUpRight, Shield, Lock } from 'lucide-react';
import { JSX, useState, useEffect } from 'react';

// 2. Define a type for our particle state
interface Particle {
  cx: number;
  cy: number;
  delay: string;
}



/**
 * The Hero section component with cybersecurity theme.
 * This is a stateless Server Component.
 */
export default function Hero(): JSX.Element {

  // 3. Set up state to hold the particles, defaulting to an empty array
  const [particles, setParticles] = useState<Particle[]>([]);

  // 4. Use useEffect to generate particles only on the client, after mount
  useEffect(() => {
    // This code only runs in the browser, after hydration
    const newParticles = [...Array(12)].map((_, i) => ({
      cx: 200 + Math.random() * 200 - 100,
      cy: 200 + Math.random() * 200 - 100,
      delay: `${i * 0.5}s`,
    }));
    setParticles(newParticles);
  }, []); // The empty array [] ensures this runs only once

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column - Text Content */}
        <div className="max-w-2xl">
          {/* Clean Security Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/30 rounded-full px-4 py-2 mb-8 opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
            <Shield className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-white/90 font-medium">Enterprise Security</span>
          </div>

          {/* Main Headline - Clean & Simple */}
          <h1 className="text-white font-bold leading-tight mb-6">
            <span className="block text-5xl lg:text-6xl mb-2 opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
              Start Seeing,
            </span>
            <span className="block text-5xl lg:text-6xl text-blue-400 opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards]">
              Stop Guessing.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-white/70 text-lg mb-10 leading-relaxed opacity-0 animate-[fadeIn_1s_ease-out_0.6s_forwards]">
            AI-powered observability and next-generation cybersecurity solutions to protect and optimize your business.
          </p>

          {/* Simple CTA Buttons */}
          <div className="flex flex-wrap gap-4 opacity-0 animate-[fadeIn_1s_ease-out_0.8s_forwards]">
            <a
              href="#performance"
              className="group inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
            >
              <span className="font-medium">Get Started</span>
              <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#solutions"
              className="group inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white px-6 py-3 rounded-lg transition-all duration-300"
            >
              <span className="font-medium">Learn More</span>
              <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Right Column - Modern SVG Illustration */}
        <div className="hidden lg:flex items-center justify-center relative h-[500px] opacity-0 animate-[fadeIn_1.2s_ease-out_1s_forwards]">
          <svg viewBox="0 0 400 400" className="w-full h-full max-w-md">
            <defs>
              {/* Gradients */}
              <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="lightBlueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
              <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>

              {/* Glow Filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer Ring - Rotating */}
            <circle
              cx="200"
              cy="200"
              r="160"
              fill="none"
              stroke="url(#blueGradient)"
              strokeWidth="1"
              opacity="0.3"
              strokeDasharray="10 5"
              className="animate-[spin_20s_linear_infinite]"
              style={{ transformOrigin: 'center' }}
            />

            {/* Middle Ring */}
            <circle
              cx="200"
              cy="200"
              r="120"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="1"
              opacity="0.2"
            />

            {/* Inner Hexagon - Main Shape */}
            <g
              // className="animate-[float_6s_ease-in-out_infinite] "
              style={{ transformOrigin: 'center' }}
              transform="translate(0 12)"
            >
              <polygon
                points="200,100 270,140 270,220 200,260 130,220 130,140"
                fill="rgba(59, 130, 246, 0.1)"
                stroke="url(#blueGradient)"
                strokeWidth="2"
                filter="url(#glow)"
              />

              {/* Inner Shield */}
              <path
                d="M200,130 L240,150 L240,200 Q240,220 200,235 Q160,220 160,200 L160,150 Z"
                fill="url(#lightBlueGradient)"
                opacity="0.8"
              />

              {/* Lock Icon in Center */}
              <rect x="190" y="175" width="20" height="25" rx="2" fill="white" opacity="0.9" />
              <circle cx="200" cy="170" r="8" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />

              {/* Golden Key Accent (minimal) */}
              <circle cx="200" cy="185" r="3" fill="url(#goldAccent)" opacity="0.8" />
            </g>

            {/* Orbiting Dots */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 200 + Math.cos(rad) * 140;
              const y = 200 + Math.sin(rad) * 140;
              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#60a5fa"
                    className="animate-[pulse_2s_ease-in-out_infinite]"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                  <line
                    x1="200"
                    y1="200"
                    x2={x}
                    y2={y}
                    stroke="#60a5fa"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                </g>
              );
            })}

            {/* 5. Render particles from state. This will be empty on server and initial render, then populate on mount. */}
            {particles.map((particle, i) => (
              <circle
                key={`particle-${i}`}
                cx={particle.cx}
                cy={particle.cy}
                r="1.5"
                fill="white"
                opacity="0.4"
                className="animate-[float_4s_ease-in-out_infinite]"
                style={{ animationDelay: particle.delay }}
              />
            ))}
          </svg>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(0.8);
          }
        }
      `}</style>
    </div>
  );
}