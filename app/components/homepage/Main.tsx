"use client"

// components/homepage/Hero/Hero.tsx
import dynamic from "next/dynamic";
import HeroText from "./HeroText";

// Dynamically import the client-only part
const HeroIllustration = dynamic(() => import("./HeroIllustration"), { ssr: false });

export default function HeroSection() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <HeroText />
        <HeroIllustration />
      </div>
    </section>
  );
}
