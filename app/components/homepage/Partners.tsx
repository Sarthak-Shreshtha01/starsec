"use client"

import React, { JSX } from 'react';
import Image from 'next/image';

// Define a type for partner logos
interface PartnerLogo {
  id: string;
  src: string;
  alt: string;
}

// Array of partner logos (replace with your actual logo paths)
const partnerLogos: PartnerLogo[] = [
  { id: '42gears', src: 'https://placehold.co/150x50/ffffff/1a2561?text=42GEARS', alt: '42Gears Logo' },
  { id: 'paloalto', src: 'https://placehold.co/150x50/ffffff/1a2561?text=Palo+Alto', alt: 'Palo Alto Networks Logo' },
  { id: 'gtb', src: 'https://placehold.co/150x50/ffffff/1a2561?text=GTB', alt: 'GTB Technologies Logo' },
  { id: 'opentext', src: 'https://placehold.co/150x50/ffffff/1a2561?text=OpenText', alt: 'OpenText Logo' },
  { id: 'ibm', src: 'https://placehold.co/150x50/ffffff/1a2561?text=IBM', alt: 'IBM Logo' },
  { id: 'microsoft', src: 'https://placehold.co/150x50/ffffff/1a2561?text=Microsoft', alt: 'Microsoft Logo' },
  { id: 'cisco', src: 'https://placehold.co/150x50/ffffff/1a2561?text=Cisco', alt: 'Cisco Logo' },
];

/**
 * The "Our Trusted Technology Partners" section.
 * Features a title, description, and a scrolling list of partner logos.
 * This is a stateless Server Component.
 */
export default function Partners(): JSX.Element {
  return (
    <section id="partners" className="py-24 px-6 bg-gray-100 text-gray-800"> {/* Light grey background */}
      
      <div className="max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center mb-16">
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold text-blue-700 mb-3 uppercase tracking-wider">
              Partner Highlights
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2561] leading-tight">
              Our Trusted Technology Partners
            </h2>
          </div>
          {/* Right Description */}
          <div className="mt-8 lg:mt-0">
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              We partner with the most innovative and reliable technology leaders, ensuring our clients receive the
              best security and IT solutions.
            </p>
          </div>
        </div>

        {/* Partner Logos Scroll Section */}
        <div className="relative overflow-hidden py-8">
          {/* Duplicate the logos for a seamless infinite scroll effect */}
          <div className="flex animate-scroll-logos">
            {/* First set of logos */}
            {partnerLogos.map((partner) => (
              <div key={`1-${partner.id}`} className="flex-shrink-0 w-[200px] h-[70px] flex items-center justify-center p-4 mx-4 bg-white rounded-lg shadow-sm">
                <Image src={partner.src} alt={partner.alt} width={150} height={50} className="max-h-full max-w-full object-contain" unoptimized />
              </div>
            ))}
            {/* Second set of logos (for seamless loop) */}
            {partnerLogos.map((partner) => (
              <div key={`2-${partner.id}`} className="flex-shrink-0 w-[200px] h-[70px] flex items-center justify-center p-4 mx-4 bg-white rounded-lg shadow-sm">
                <Image src={partner.src} alt={partner.alt} width={150} height={50} className="max-h-full max-w-full object-contain" unoptimized />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind CSS keyframe for scrolling animation */}
      <style jsx>{`
        @keyframes scrollLogos {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%); /* Scroll half the width of the duplicated list */
          }
        }
        .animate-scroll-logos {
          animation: scrollLogos 30s linear infinite; /* Adjust duration as needed */
          width: fit-content; /* Ensure the container is wide enough for duplication */
        }
      `}</style>
    </section>
  );
}
