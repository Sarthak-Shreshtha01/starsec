"use client";

import { useState, useEffect } from "react";

interface Particle {
  cx: number;
  cy: number;
  delay: string;
}

export default function HeroIllustration() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles = [...Array(12)].map((_, i) => ({
      cx: 200 + Math.random() * 200 - 100,
      cy: 200 + Math.random() * 200 - 100,
      delay: `${i * 0.5}s`,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="hidden lg:flex items-center justify-center relative h-[500px] opacity-0 animate-[fadeIn_1.2s_ease-out_1s_forwards]">
      <svg viewBox="0 0 400 400" className="w-full h-full max-w-md">
        {/* Gradients, filters, etc. */}
        <defs>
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
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rings, shapes, etc. */}
        <circle cx="200" cy="200" r="160" fill="none" stroke="url(#blueGradient)" strokeWidth="1" opacity="0.3" strokeDasharray="10 5" className="animate-[spin_20s_linear_infinite]" style={{ transformOrigin: "center" }} />
        <circle cx="200" cy="200" r="120" fill="none" stroke="#60a5fa" strokeWidth="1" opacity="0.2" />

        {/* Hexagon Shield */}
        <g transform="translate(0 12)">
          <polygon
            points="200,100 270,140 270,220 200,260 130,220 130,140"
            fill="rgba(59, 130, 246, 0.1)"
            stroke="url(#blueGradient)"
            strokeWidth="2"
            filter="url(#glow)"
          />
          <path d="M200,130 L240,150 L240,200 Q240,220 200,235 Q160,220 160,200 L160,150 Z" fill="url(#lightBlueGradient)" opacity="0.8" />
          <rect x="190" y="175" width="20" height="25" rx="2" fill="white" opacity="0.9" />
          <circle cx="200" cy="170" r="8" fill="none" stroke="white" strokeWidth="2" opacity="0.9" />
          <circle cx="200" cy="185" r="3" fill="url(#goldAccent)" opacity="0.8" />
        </g>

        {/* Orbiting Dots */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x = 200 + Math.cos(rad) * 140;
          const y = 200 + Math.sin(rad) * 140;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill="#60a5fa" className="animate-[pulse_2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.3}s` }} />
              <line x1="200" y1="200" x2={x} y2={y} stroke="#60a5fa" strokeWidth="0.5" opacity="0.2" />
            </g>
          );
        })}

        {/* Particles */}
        {particles.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r="1.5" fill="white" opacity="0.4" className="animate-[float_4s_ease-in-out_infinite]" style={{ animationDelay: p.delay }} />
        ))}
      </svg>
    </div>
  );
}
