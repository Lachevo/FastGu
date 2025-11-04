"use client";

import type React from "react";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useTheme } from "next-themes";

interface CursorTrackingLogoProps {
  trackingRef: React.RefObject<HTMLElement>;
}

export function CursorTrackingLogo({ trackingRef }: CursorTrackingLogoProps) {
  const { theme } = useTheme();
  const isDarkTheme = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);

  // Motion values for tracking cursor
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform mouse position into rotation
  const rotateX = useTransform(y, [0, 400], [20, -20]);
  const rotateY = useTransform(x, [0, 400], [-20, 20]);

  useEffect(() => {
    const trackingElement = trackingRef.current;

    if (!trackingElement) return;

    const handleMouseMove = (event: MouseEvent) => {
      // Get tracking element bounds to check if mouse is in bounds
      const trackingRect = trackingElement.getBoundingClientRect();

      // Check if mouse is within tracking element
      const isInTrackingArea =
        event.clientX >= trackingRect.left &&
        event.clientX <= trackingRect.right &&
        event.clientY >= trackingRect.top &&
        event.clientY <= trackingRect.bottom;

      if (isInTrackingArea && containerRef.current) {
        // Get container bounds for relative positioning
        const containerRect = containerRef.current.getBoundingClientRect();

        // Set position relative to container
        x.set(event.clientX - containerRect.left);
        y.set(event.clientY - containerRect.top);
      }
    };

    // Add event listener
    window.addEventListener("mousemove", handleMouseMove);

    // Clean up
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [trackingRef, x, y]);

  return (
    <motion.div
      ref={containerRef}
      className="flex items-center justify-center w-14 h-14"
      style={{ perspective: 400 }}
    >
      <motion.div
        className={`flex items-center justify-center w-full h-full rounded-full ${
          isDarkTheme
            ? "bg-zinc-900 border border-blue-500/30"
            : "bg-white border border-blue-500/20"
        }`}
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          transition: { type: "spring", stiffness: 300, damping: 30 },
        } as any}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Prefer the uploaded file at /logoFastGuzo.jpg (root of public/). If not present,
            fall back to /images/fastguzo-logo.png. If both fail, replace with initials. */}
        {
          /* Manage a small src state so we can attempt multiple fallbacks */
        }
        {/* eslint-disable-next-line react-hooks/rules-of-hooks */}
        {(() => {
          const [src, setSrc] = useState<string>("/logoFastGuzo.jpg")

          return (
            <img
              src={src}
              alt="FastGuzo"
              className="w-12 h-12 object-contain rounded-full"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement
                // If we haven't tried the images fallback yet, try the images path
                if (src !== "/images/fastguzo-logo.png") {
                  setSrc("/images/fastguzo-logo.png")
                  return
                }

                // Final fallback: replace with initials
                img.replaceWith(
                  Object.assign(document.createElement("span"), {
                    innerText: "FG",
                    className: "text-2xl font-bold text-blue-500",
                  })
                )
              }}
            />
          )
        })()}
      </motion.div>
    </motion.div>
  );
}
