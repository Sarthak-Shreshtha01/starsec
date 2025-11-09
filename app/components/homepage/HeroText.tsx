// components/homepage/Hero/HeroText.tsx
import { ArrowUpRight, Shield } from "lucide-react";

export default function HeroText() {
  return (
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/30 rounded-full px-4 py-2 mb-8 opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
        <Shield className="w-4 h-4 text-blue-400" />
        <span className="text-sm text-white/90 font-medium">Enterprise Security</span>
      </div>

      <h1 className="text-white font-bold leading-tight mb-6">
        <span className="block text-5xl lg:text-6xl mb-2 opacity-0 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
          Start Seeing,
        </span>
        <span className="block text-5xl lg:text-6xl text-blue-400 opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards]">
          Stop Guessing.
        </span>
      </h1>

      <p className="text-white/70 text-lg mb-10 leading-relaxed opacity-0 animate-[fadeIn_1s_ease-out_0.6s_forwards]">
        AI-powered observability and next-generation cybersecurity solutions to protect and optimize your business.
      </p>

      <div className="flex flex-wrap gap-4 opacity-0 animate-[fadeIn_1s_ease-out_0.8s_forwards]">
        <a
          href="#performance"
          className="group inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
        >
          <span className="font-medium">Get Started</span>
          <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        <a
          href="#solutions"
          className="group inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white px-6 py-3 rounded-lg transition-all duration-300"
        >
          <span className="font-medium">Learn More</span>
          <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
