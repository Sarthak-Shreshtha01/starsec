import Image from "next/image";
import { JSX } from "react";

/**
 * The About Us section component.
 * This is a stateless Server Component.
 */
export default function AboutUs(): JSX.Element {
  return (
    <section id="about" className="py-24 px-6 bg-white text-center">
      <div className="max-w-4xl mx-auto">
        {/* Section Pre-title */}
        <p className="text-sm font-semibold text-blue-700 mb-2 uppercase">about us</p>
        
        {/* Section Title */}
        <h2 className="text-5xl font-bold text-[#1a2561] leading-tight mb-8">
          Building Stronger, Safer Networks for a Smarter Tomorrow
        </h2>
        
        {/* Paragraph 1 */}
        <p className="text-gray-700 text-lg mb-6 leading-relaxed">
          GWC NETWORKS has provided customized solutions to help enterprises reach maximum performance combined
          with enhanced security and platform reliability since 2004. Its comprehensive suite helps businesses build strong
          networks and observability while protecting their assets through cyber security and advancing digital
          advancements.
        </p>
        
        {/* Paragraph 2 */}
        <p className="text-gray-700 text-lg mb-10 leading-relaxed">
          We offer one-of-a-kind, customized solutions for network monitoring, IT security, and cloud services, along with
          enterprise application development, tailored to meet each client's unique requirements. Our solutions empower
          organizations worldwide with the tools they need to operate efficiently and stay competitive in today's fast-paced
          digital era.
        </p>

        {/* Learn More Button */}
        <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 shadow-lg">
          LEARN MORE <span className="ml-2">&gt;</span>
        </button>
      </div>
      
      {/* Decorative background network lines */}
      <div className="relative mt-20 h-64">
        <Image
          src="/images/network-bg.png" // You'll need to add an image to public/images/network-bg.png
          alt="Network background"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div> */}
      </div>
    </section>
  );
}