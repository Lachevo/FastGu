"use client";

import { useState, useEffect } from "react";

// This is a debugging component to help identify cursor tracking issues
export function DebugCursorTracking() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isTracking, setIsTracking] = useState(false);
  const [heroElement, setHeroElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // Try to find the hero element
    const heroEl = document.getElementById("hero-tracking-container");
    setHeroElement(heroEl);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsTracking(true);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!isTracking) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 text-white p-2 rounded-md text-xs z-50">
      <div>
        Cursor: {position.x}, {position.y}
      </div>
      <div>Hero element: {heroElement ? "Found" : "Not found"}</div>
      <div>Hero ID: hero-tracking-container</div>
    </div>
  );
}
