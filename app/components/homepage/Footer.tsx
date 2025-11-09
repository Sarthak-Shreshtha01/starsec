"use client"

import React, { JSX } from 'react';
import { MapPin, ArrowUp, Linkedin, Twitter, Mail, Phone } from 'lucide-react'; // Added Mail and Phone icons
import Image from 'next/image';

/**
 * The website footer.
 * This is a Client Component to handle the "scroll to top" button.
 * The "sticky reveal" effect is handled by CSS (sticky) and z-index,
 * working with the layout in app/page.tsx.
 */
export default function Footer(): JSX.Element {

  // Handler for the "Back to Top" button
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      id="footer"
      // This is the correct class list for the "sticky reveal" effect
      className="relative bg-white text-gray-800 py-10 px-6 sticky bottom-0 z-5"
    >
      <div className="max-w-7xl mx-auto">

        {/* Top Section: Logo, Links */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">

          {/* Column 1: GWC Info (Spans 2 columns on large screens) */}
          <div className="lg:col-span-2">
            <h2 className="text-5xl font-bold text-blue-800 mb-4">
              <Image
                src="/images/starsecFullLogo.png"
                alt="StarSec Networks Logo"
                width={200}
                height={60}
              />
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2004, UAE-based GWC NETWORKS is a global leader in innovative solutions for Network Security, Cyber Security, Monitoring, Compliance, and Digital Forensics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-700 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-700 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (Merged Menu and Quick Links) */}
          <div>
            <h3 className="text-lg font-semibold text-[#1a2561] mb-4">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-blue-700">Home</a></li>
              <li><a href="#about" className="text-gray-600 hover:text-blue-700">About us</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-blue-700">Services</a></li>
              <li><a href="#solutions" className="text-gray-600 hover:text-blue-700">Solutions</a></li>
              <li><a href="#resources" className="text-gray-600 hover:text-blue-700">Resources</a></li>
              <li><a href="#blogs" className="text-gray-600 hover:text-blue-700">Blogs</a></li>
              <li><a href="#careers" className="text-gray-600 hover:text-blue-700">Careers</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-blue-700">Contact Form</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Us (New Info) */}
          <div>
            <h3 className="text-lg font-semibold text-[#1a2561] mb-4">CONTACT US</h3>
            <ul className="space-y-4 text-sm">
              {/* General Inquiry */}
              <li>
                <h4 className="font-semibold text-gray-700">General Inquiry</h4>
                <a href="mailto:info@starsectechnologies.com" className="flex items-center gap-2 text-gray-600 hover:text-blue-700">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  info@starsectechnologies.com
                </a>
                <a href="tel:+919045686105" className="flex items-center gap-2 text-gray-600 hover:text-blue-700">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  +91 9045686105
                </a>
              </li>
              {/* Sales Inquiry */}
              <li>
                <h4 className="font-semibold text-gray-700">Sales Inquiry</h4>
                <a href="mailto:sales@starsectechnologies.com" className="flex items-center gap-2 text-gray-600 hover:text-blue-700">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  sales@starsectechnologies.com
                </a>
              </li>
              {/* Technical Inquiry */}
              <li>
                <h4 className="font-semibold text-gray-700">Technical Inquiry</h4>
                <a href="mailto:support@starsectechnologies.com" className="flex items-center gap-2 text-gray-600 hover:text-blue-700">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  support@starsectechnologies.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Section: Location Cards */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <LocationCard title="DUBAI – UAE" />
          <LocationCard title="GURUGRAM – INDIA" subtitle="CORPORATE OFFICE" />
          <LocationCard title="DELHI – INDIA" subtitle="REGISTERED OFFICE" />
          <LocationCard title="NEW YORK – USA" />
        </div> */}

        {/* Bottom Bar: Copyright & Privacy */}
        <div className="border-t border-gray-200 pt-8 flex justify-between items-center text-sm">
          <p className="text-gray-500">
            © COPYRIGHT 2025 - GWC NETWORKS LLC
          </p>
          <a href="#privacy" className="text-gray-600 hover:text-blue-700">
            Privacy Policy
          </a>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="absolute bottom-10 right-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-700 hover:bg-gray-100 hover:shadow-xl transition-all"
          aria-label="Back to top"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      </div>
    </footer>
  );
}

/**
 * A helper component for the location cards.
 */
function LocationCard({ title, subtitle }: { title: string, subtitle?: string }) {
  return (
    <div className="bg-gray-50 p-8 rounded-lg text-center h-48 flex flex-col justify-center items-center">
      <MapPin className="w-8 h-8 text-yellow-600 mb-4" />
      <h4 className="text-lg font-bold text-[#1a2561]">
        {title}
      </h4>
      {subtitle && (
        <p className="text-xs text-gray-500 uppercase">{subtitle}</p>
      )}
    </div>
  );
}

