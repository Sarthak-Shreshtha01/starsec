import React, { JSX } from 'react';

// Define a type for our resource items
interface ResourceItem {
  title: string;
  description: string;
  href: string;
}

// Array of resource data based on your list
const resourceList: ResourceItem[] = [
  {
    title: 'Blogs',
    description: 'Explore our latest articles, insights, and expert opinions on network security, observability, and compliance.',
    href: '#blogs',
  },
  {
    title: 'Data Sheets',
    description: 'Get detailed technical specifications, features, and benefits for our complete range of products and solutions.',
    href: '#datasheets',
  },
  {
    title: 'Career',
    description: 'Join our team of experts and help us build a safer digital future. Explore open positions and learn about our culture.',
    href: '#careers',
  },
];

/**
 * The "Resources" section.
 * Features a horizontal "strip" layout on a dark, animated background.
 * This is a stateless Server Component.
 */
export default function Resources(): JSX.Element {
  return (
    <section 
      id="resources" 
      className="py-24 px-6 bg-gradient-to-br from-[#1a2561] via-[#243175] to-[#2d3a85] relative overflow-hidden text-white"
    >
      {/* Background decorative blur elements (from your prompt) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-2 border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/10 rounded-full"></div>
      </div>

      {/* Floating particles (from your prompt) */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-white/30 rounded-full animate-pulse"
          style={{
            width: Math.random() * 6 + 2 + 'px',
            height: Math.random() * 6 + 2 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animationDelay: Math.random() * 2 + 's',
            animationDuration: Math.random() * 3 + 2 + 's',
          }}
        />
      ))}

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl lg:text-5xl font-bold text-white text-center mb-16">
          Our Resources
        </h2>
        
        {/* Resources "Strip" */}
        <div className="flex flex-col md:flex-row justify-center items-center md:divide-x md:divide-white/30 gap-10 md:gap-0">
          {resourceList.map((resource) => (
            <a 
              key={resource.title} 
              href={resource.href} 
              className="group md:px-12 text-center flex flex-col items-center md:items-start"
            >
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                {resource.title}
              </h3>
              <p className="text-white/80 max-w-xs leading-relaxed">
                {resource.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

