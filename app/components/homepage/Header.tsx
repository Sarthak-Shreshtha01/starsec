"use client"

import React, { JSX, useState } from 'react';
import { ChevronDown, Send } from 'lucide-react';
import Image from 'next/image';

// Define a type for the navigation item objects
interface NavigationItem {
  label: string;
  href: string;
  hasDropdown?: boolean; // The '?' makes this property optional
}

// Apply the type to the array
const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '#' },
  { label: 'About us', href: '#about' },
  {
    label: 'Services',
    href: '#services',
    hasDropdown: true
  },
  {
    label: 'Solutions',
    href: '#solutions',
    hasDropdown: true
  },
  {
    label: 'Resources',
    href: '#resources',
    hasDropdown: true
  },
  { label: 'Business Partners', href: '#partners' },
  { label: 'Clients', href: '#clients' },
  { label: 'Careers', href: '#careers' },
];

/**
 * The main navigation header.
 * This is a Client Component because it uses the useState hook
 * for managing the active dropdown menu.
 */
export default function Header(): JSX.Element {
  // Type the state: it can be a 'string' (the label) or 'null'
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="relative z-10 px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
      <div className="flex items-center">
        {/* Logo */}
        <div className="text-white font-bold text-3xl pr-4 tracking-wider">
          <Image
            src="/images/starsecFullLogo.png"
            alt="StarSec Logo"
            width={200}
            height={100}
          />
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center  space-x-8">
        {navigationItems.map((item) => (
          <div key={item.label} className="relative group">
            <a
              href={item.href}
              className="text-black/90 hover:text-black transition-colors flex items-center gap-1 text-sm font-medium"
              // Set the active dropdown label on mouse enter
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
              // Clear it on mouse leave
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.label}
              {item.hasDropdown && (
                <ChevronDown className="w-4 h-4" />
              )}
            </a>
            {/* TODO: Add dropdown menu component here.
              You would conditionally render it based on (activeDropdown === item.label)
            */}
          </div>
        ))}
      </div>

      {/* Contact Button */}
      <button className="flex items-center gap-2 bg-transparent border-2 border-black/80 text-black px-6 py-2.5 rounded-full hover:bg-black/10 transition-all duration-300 text-sm font-medium">
        CONTACT US
        <Send className="w-4 h-4" />
      </button>
    </nav>
  );
}

