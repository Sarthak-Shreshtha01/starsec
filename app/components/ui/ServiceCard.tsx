/**
 * A helper component for rendering each service card.
 */
"use client";

import Image from "next/image";
import { JSX } from "react";

interface ServiceItem {
  title: string;
  description: string;
  imageUrl: string;
}

export function ServiceCard({ title, description, imageUrl }: ServiceItem): JSX.Element {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group">
      {/* Image */}
      <div className="h-48 overflow-hidden">
        {/* <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/600x400/cccccc/ffffff?text=Image+Error';
          }}
        /> */}

        <Image src={imageUrl}
         alt={title} 
         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
         width={600} 
        height={400}
        unoptimized

         onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/600x400/cccccc/ffffff?text=Image+Error';
          }}
        
 />
      </div>
      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#1a2561] mb-3 h-14">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}