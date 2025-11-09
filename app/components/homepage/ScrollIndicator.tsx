import { JSX } from "react";

/**
 * A simple, animated scroll-down indicator.
 * This is a stateless Server Component.
 */
export default function ScrollIndicator(): JSX.Element {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-1Mask">
      <div className="flex flex-col items-center gap-2 text-white/60 animate-bounce">
        {/* Animated mouse icon */}
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

