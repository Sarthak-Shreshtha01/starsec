import React, { JSX } from 'react';
import {
  Activity,
  ShieldCheck,
  Laptop, // Changed for Endpoint Security
  ShieldAlert, // Re-used for SOC/NOC
  CloudCog, // New Icon for Cloud Security
  ClipboardCheck, // New Icon for GRC
} from 'lucide-react';

// Define a type for our solution items
interface SolutionItem {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
}

// Array of solution data - UPDATED with your new content
const solutionsList: SolutionItem[] = [
  {
    icon: Laptop,
    title: 'ENDPOINT SECURITY',
    description: 'Endpoint Detection and Response(EDR), Extended Detection & Response(XDR), Data Leakage Prevention(DLP), Disk Encryption, Security Awareness Trainings, Mobile Device Management(MDM), Email Security.',
  },
  {
    icon: ShieldCheck,
    title: 'NETWORK SECURITY',
    description: 'Firewall, Network Intrusion Prevention(NIPS), Secure Access Service Edge(SASE), Zero Trust Network Access(ZTNA).',
  },
  {
    icon: Activity,
    title: 'MONITORING AND OBSERVABILITY',
    description: 'Network Performance Monitoring(NPM), Application Performance Monitoring(APM), Database Performance Monitoring(DPM), Cloud Monitoring.',
  },
  {
    icon: ShieldAlert,
    title: 'SOC/NOC',
    description: 'Security Incident & Event Management(SIEM), Security Orchestration Automation & Response(SOAR), Operational Technology(OT-SOC), IoT SOC.',
  },
  {
    icon: CloudCog,
    title: 'CLOUD SECURITY',
    description: 'Comprehensive security for your cloud environments (IaaS, PaaS, SaaS), ensuring data protection, identity management, and threat detection.',
  },
  {
    icon: ClipboardCheck,
    title: 'GOVERNANCE, RISK & COMPLIANCE (GRC)',
    description: 'Streamline GRC processes with automated assessments, continuous monitoring, and reporting to meet industry regulations and internal policies.',
  },
];

/**
 * The "Our Solutions" section.
 * Features a sticky left column and a scrollable right column on large screens.
 * This is a stateless Server Component.
 */
export default function OurSolutions(): JSX.Element {
  return (
    <section id="solutions" className="py-24 px-6 bg-gray-50 text-gray-800  ">
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-3 lg:gap-16">
        
        {/* Left Sticky Column */}
        <div className="lg:col-span-1 lg:sticky lg:top-24 h-fit mb-12 lg:mb-0">
          <p className="text-sm font-semibold text-blue-700 mb-3 uppercase tracking-wider">
            Our Solutions
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1a2561] leading-tight mb-6">
            End-to-End Network Observability, Security, and Compliance
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Our comprehensive suite of solutions provides a unified view of your
            entire IT ecosystem, enabling you to proactively monitor, secure, and
            manage your network infrastructure with confidence.
          </p>
        </div>

        {/* Right Scrolling Column - Now maps the 4 new items */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
          {solutionsList.map((solution) => (
            <SolutionCard
              key={solution.title}
              icon={solution.icon}
              title={solution.title}
              description={solution.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// A helper component for rendering each solution card
function SolutionCard({
  icon: Icon,
  title,
  description,
}: SolutionItem): JSX.Element {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mb-6">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-[#1a2561] mb-3">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}


