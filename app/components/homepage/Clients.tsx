"use client"

import React, { JSX, useEffect, useState } from "react";
import Image from "next/image";

interface ClientLogo {
  id: string;
  src: string;
  alt: string;
}

const indiaClients: ClientLogo[] = [
  { id: "embcorp", src: "https://placehold.co/150x50/1a2561/ffffff?text=embcorp", alt: "Embcorp Logo" },
  { id: "amagi", src: "https://placehold.co/150x50/1a2561/ffffff?text=amagi", alt: "Amagi Logo" },
  { id: "sindhuja", src: "https://placehold.co/150x50/1a2561/ffffff?text=Sindhuja", alt: "Sindhuja Logo" },
  { id: "ks", src: "https://placehold.co/150x50/1a2561/ffffff?text=K&S+Partners", alt: "K&S Partners Logo" },
  { id: "sheela", src: "https://placehold.co/150x50/1a2561/ffffff?text=Sheela+Group", alt: "Sheela Group Logo" },
  { id: "jain", src: "https://placehold.co/150x50/1a2561/ffffff?text=Jain+Finance", alt: "Jain Finance Logo" },
];

const middleEastClients: ClientLogo[] = [
  { id: "lion", src: "https://placehold.co/150x50/1a2561/ffffff?text=Lion", alt: "Lion Logo" },
  { id: "ducab", src: "https://placehold.co/150x50/1a2561/ffffff?text=Ducab", alt: "Ducab Logo" },
  { id: "dubaiholding", src: "https://placehold.co/150x50/1a2561/ffffff?text=Dubai+Holding", alt: "Dubai Holding Logo" },
  { id: "magnati", src: "https://placehold.co/150x50/1a2561/ffffff?text=Magnati", alt: "Magnati Logo" },
  { id: "dubaipetroleum", src: "https://placehold.co/150x50/1a2561/ffffff?text=Dubai+Petroleum", alt: "Dubai Petroleum Logo" },
  { id: "ifz", src: "https://placehold.co/150x50/1a2561/ffffff?text=IFZ", alt: "IFZ Logo" },
];

const allClients = [...indiaClients, ...middleEastClients];

export default function Clients(): JSX.Element {
  return (
    <section
      id="clients"
      className="py-24 px-6 bg-gradient-to-br from-[#1a2561] via-[#243175] to-[#2d3a85] relative overflow-hidden text-white"
    >
      {/* Decorative elements - keep them, but don't force ancestor overflow-hidden */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-2 border-white/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/10 rounded-full" />
      </div>

      <ClientDecorativeElements />

      <div className="relative z-10 max-w-7xl mx-auto lg:grid lg:grid-cols-3 lg:gap-16">
        {/* Left sticky column */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 h-fit mb-12 lg:mb-0">
            <p className="text-sm font-semibold text-blue-300 mb-3 uppercase tracking-wider">Client Highlights</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">Our Clients Are Industry Leaders</h2>
          </div>
        </div>

        {/* Right scrolling column */}
        <div className="lg:col-span-2">
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-white mb-6">Our Clients</h3>

            {/* VIEWPORT: overflow-hidden here so sticky ancestor is unaffected */}
            <div className="logos-viewport w-full overflow-hidden">
              {/* TRACK: holds two copies of the logo list and is animated */}
              <div className="logo-track inline-flex items-center whitespace-nowrap will-change-transform">
                {/* first copy */}
                <div className="logo-group inline-flex items-center">
                  {allClients.map((client) => (
                    <div
                      key={`1-${client.id}`}
                      className="logo-item flex-shrink-0 w-[200px] h-[70px] flex items-center justify-center p-4 mx-4 bg-white/90 rounded-lg shadow-sm"
                      aria-hidden="false"
                    >
                      <Image src={client.src} alt={client.alt} width={150} height={50} className="max-h-full max-w-full object-contain" unoptimized />
                    </div>
                  ))}
                </div>

                {/* second copy (duplicate) — mark as presentation-only for accessibility */}
                <div className="logo-group inline-flex items-center" aria-hidden="true">
                  {allClients.map((client) => (
                    <div key={`2-${client.id}`} className="logo-item flex-shrink-0 w-[200px] h-[70px] flex items-center justify-center p-4 mx-4 bg-white/90 rounded-lg shadow-sm">
                      <Image src={client.src} alt="" width={150} height={50} className="max-h-full max-w-full object-contain" unoptimized />
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        /* animation - track scrolls left by 50% of its own width (i.e. one copy) */
        @keyframes scrollLogos {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* apply animation to the track */
        .logo-track {
          animation: scrollLogos 40s linear infinite;
        }

        /* ensure items do not wrap and stay fixed width */
        .logo-item {
          /* already set via tailwind classes; ensure no shrink */
          flex: 0 0 auto;
        }

        /* make the animation slower/faster by changing duration above */
        @media (prefers-reduced-motion: reduce) {
          .logo-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

interface DecorativeElementStyle {
  width: string;
  height: string;
  top: string;
  left: string;
  animationDelay: string;
  animationDuration: string;
}

function ClientDecorativeElements() {
  const [styles, setStyles] = useState<DecorativeElementStyle[]>([]);

  useEffect(() => {
    const generatedStyles: DecorativeElementStyle[] = [...Array(20)].map(() => ({
      width: Math.random() * 6 + 2 + "px",
      height: Math.random() * 6 + 2 + "px",
      top: Math.random() * 100 + "%",
      left: Math.random() * 100 + "%",
      animationDelay: Math.random() * 2 + "s",
      animationDuration: Math.random() * 3 + 2 + "s",
    }));
    setStyles(generatedStyles);
  }, []);

  return (
    <>
      {styles.map((style, i) => (
        <div
          key={i}
          className="absolute bg-white/30 rounded-full animate-pulse"
          style={style}
        />
      ))}
    </>
  );
}
