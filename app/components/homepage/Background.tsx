import { JSX } from "react";

/**
 * Background decorative elements with flowing wave lines.
 * This is a stateless Server Component.
 */
export default function Background(): JSX.Element {
  return (
    <>
      {/* Flowing wave lines SVG background */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <svg 
  viewBox="0 0 1400 700" 
  xmlns="http://www.w3.org/2000/svg" 
  className="w-full h-full"
  preserveAspectRatio="xMidYMid slice"
>
  <defs>
    {/* Blue gradient for waves - increased stop opacity */}
    <linearGradient id="blueWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.8 }} />
      <stop offset="50%" style={{ stopColor: '#60a5fa', stopOpacity: 0.6 }} />
      <stop offset="100%" style={{ stopColor: '#93c5fd', stopOpacity: 0.4 }} />
    </linearGradient>

    {/* Secondary lighter blue gradient - increased stop opacity and made stops lighter */}
    <linearGradient id="lightBlueWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style={{ stopColor: '#bfdbfe', stopOpacity: 0.7 }} /> {/* Lighter blue, more opaque */}
      <stop offset="50%" style={{ stopColor: '#eff6ff', stopOpacity: 0.5 }} /> {/* Very light blue/almost white, more opaque */}
      <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 0.3 }} /> {/* White, more opaque */}
    </linearGradient>

    {/* Golden accent gradient (subtle) - increased stop opacity and made stops brighter */}
    <linearGradient id="goldWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style={{ stopColor: '#fcd34d', stopOpacity: 0.6 }} /> {/* Brighter gold, more opaque */}
      <stop offset="50%" style={{ stopColor: '#fde68a', stopOpacity: 0.4 }} /> {/* Lighter gold, more opaque */}
      <stop offset="100%" style={{ stopColor: '#fffbeb', stopOpacity: 0.2 }} /> {/* Very light gold, more opaque */}
    </linearGradient>
  </defs>
    
  {/* Top flowing wave lines - Blue */}
  <path 
    d="M -100 150 Q 150 200 400 160 T 800 190 T 1200 140 T 1600 180"
    fill="none" 
    stroke="url(#blueWaveGradient)" 
    strokeWidth="1.5" 
    opacity="1" 
  />
  
  <path
    d="M -100 180 Q 250 130 400 170 T 800 160 T 1200 200 T 1600 150"
    fill="none" 
    stroke="url(#blueWaveGradient)" 
    strokeWidth="1.5" 
    opacity="0.9"
  />
  
  <path 
    d="M -100 210 Q 200 250 400 200 T 800 230 T 1200 190 T 1600 220"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.8" 
  />
  
  <path 
    d="M -100 240 Q 300 190 400 230 T 800 220 T 1200 250 T 1600 210"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.75"
  />

  {/* Middle section - Mix of blue and subtle gold */}
  <path 
    d="M -100 300 Q 200 350 400 290 T 800 320 T 1200 280 T 1600 310"
    fill="none" 
    stroke="url(#goldWaveGradient)" 
    strokeWidth="1" 
    opacity="0.9"
  />
  
  <path 
    d="M -100 330 Q 250 280 400 320 T 800 310 T 1200 350 T 1600 300"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.65" 
  />
  
  <path 
    d="M -100 360 Q 300 310 400 350 T 800 370 T 1200 340 T 1600 380"
    fill="none" 
    stroke="url(#blueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.6"
  />
  
  <path 
    d="M -100 390 Q 200 440 400 380 T 800 410 T 1200 370 T 1600 400"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.6"
  />

  {/* Lower section - Lighter waves */}
  <path 
    d="M -100 450 Q 250 400 400 440 T 800 430 T 1200 470 T 1600 420"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.55"
  />
  
  <path 
    d="M -100 480 Q 300 530 400 470 T 800 500 T 1200 460 T 1600 490"
    fill="none" 
    stroke="url(#blueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.5"
  />
  
  <path 
    d="M -100 510 Q 200 460 400 500 T 800 490 T 1200 530 T 1600 480"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.5" 
  />
  
  <path 
    d="M -100 540 Q 250 590 400 530 T 800 560 T 1200 520 T 1600 550"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="1" 
    opacity="0.45"
  />
  
  <path 
    d="M -100 570 Q 300 520 400 560 T 800 550 T 1200 590 T 1600 540"
    fill="none" 
    stroke="url(#blueWaveGradient)" 
    strokeWidth="0.8" 
    opacity="0.42"
  />
  
  <path 
    d="M -100 600 Q 200 650 400 590 T 800 620 T 1200 580 T 1600 610"
    fill="none" 
    stroke="url(#lightBlueWaveGradient)" 
    strokeWidth="0.8" 
    opacity="0.4"
  />
</svg>
      </div>

      {/* Subtle gradient orbs for depth */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      {/* Minimal floating particles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-blue-400/20 rounded-full animate-pulse"
          style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animationDelay: Math.random() * 3 + 's',
            animationDuration: Math.random() * 4 + 3 + 's',
          }}
        />
      ))}
    </>
  );
}