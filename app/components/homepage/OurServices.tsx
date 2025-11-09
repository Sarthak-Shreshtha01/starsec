import React, { JSX } from 'react';
import { ServiceCard } from '../ui/ServiceCard';

// Define a type for our service items
interface ServiceItem {
  title: string;
  description: string;
  imageUrl: string;
}

// Array of service data based on your list and screenshot
const serviceList: ServiceItem[] = [
  {
    title: 'Governance Risk & Compliance (GRC)',
    description: 'Strategic oversight with Virtual CISO (vCISO) services and technical security validation through Vulnerability Assessment & Penetration Testing (VAPT).',
    imageUrl: 'https://placehold.co/600x400/1a2561/ffffff?text=vCISO',
  },
  {
    title: 'Managed Security Service',
    description: 'Our 24/7 managed security services monitor, detect, and respond to threats across your entire ecosystem, acting as an extension of your team.',
    imageUrl: 'https://placehold.co/600x400/1e40af/ffffff?text=MSSP',
  },
  {
    title: 'Digital Personal Data Protection Act (DPDPA)',
    description: 'Implement our enterprise-grade platform for enabling privacy, trust, and data governance at scale, ensuring full compliance with DPDPA mandates.',
    imageUrl: 'https://placehold.co/600x400/1a2561/ffffff?text=DPDPA',
  },
  {
    title: 'GAP Analysis',
    description: 'We identify critical gaps between your current security posture and industry best practices or regulatory requirements, providing a clear roadmap for remediation.',
    imageUrl: 'https://placehold.co/600x400/1e40af/ffffff?text=GAP+Analysis',
  },
  {
    title: 'Virtual DPO',
    description: 'Access expert Data Protection Officer (DPO) services on-demand. We guide your privacy strategy and ensure ongoing DPDPA compliance without the overhead.',
    imageUrl: 'https://placehold.co/600x400/1a2561/ffffff?text=vDPO',
  },
  {
    title: 'Third-Party Risk Management (TPRM)',
    description: 'Your business connections matter. We meticulously evaluate the security practices of your partners and suppliers, ensuring your ecosystem is fortified.',
    imageUrl: 'https://placehold.co/600x400/1e40af/ffffff?text=TPRM',
  },
];

/**
 * The "Our Services" section.
 * Features a grid of service cards.
 * This is a stateless Server Component.
 */
export default function OurServices(): JSX.Element {
  return (
    <section id="services" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl lg:text-5xl font-bold text-[#1a2561] text-center mb-16">
          Our Services
        </h2>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {serviceList.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              imageUrl={service.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


