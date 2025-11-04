"use client";

import Image from "next/image";
import { useTransform, motion, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { TechBadge } from "./tech-badge";
import { ExternalLink, Lock } from "lucide-react";
import type { Project } from "@/types/project";

//project images
import lorcan from "@/public/lorcan.png";
// import arsema from "@/public/arsema.png";
// import qismati from "@/public/qismati.png";
// import akababi from "@/public/akababi.png";
// import portfolio from "@/public/portfolio.png";

interface CardProps extends Project {
  i: number;
  key: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  src: string;
  color: string;
}

export function ProjectCard({
  key,
  i,
  title,
  description,
  src,
  link,
  color,
  technologies,
  progress,
  range,
  targetScale,
}: CardProps) {
  const container = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const scale = useTransform(progress, range, [1, targetScale]);

  // Adjust the vertical offset for mobile so cards don't overlap the section header
  const topStyle = isMobile ? `${i * 12}px` : `calc(-5vh + ${i * 25}px)`;

  return (
    <div
      ref={container}
      className="sticky top-0 flex h-screen items-center justify-center"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: topStyle,
        }}
        className="relative flex flex-col md:flex-row h-[600px] md:h-[500px] w-full max-w-[1000px] rounded-3xl p-6 md:p-12 origin-top"
      >
        <div className="flex flex-col md:flex-row h-full gap-6 md:gap-12">
          <div className="w-full md:w-2/5 relative md:top-[5%] text-white">
            <h2 className="text m-0 text-2xl pb-5 font-bold">{title}</h2>
            <p className="text-base [&:first-letter]:text-2xl [&:first-letter]:font-['Title']">
              {description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <TechBadge key={tech} technology={tech} />
              ))}
            </div>

            <div className="mt-6">
              {link === "#" ? (
                <div className="inline-flex items-center gap-2 text-white">
                  NDA <Lock className="w-4 h-4" />
                </div>
              ) : (
                <motion.a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white hover:underline"
                  whileHover={{ x: 5 }}
                  // Add whileTap so mobile presses show a similar translation
                  whileTap={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  View Project <ExternalLink className="w-4 h-4" />
                </motion.a>
              )}
            </div>
          </div>

          <div className="relative w-full md:w-3/5 h-64 md:h-full rounded-3xl overflow-hidden">
            <motion.div
              className="w-full h-full"
              whileHover={{ scale: 1.05 }}
              // Add whileTap so touching the image on mobile gives feedback
              whileTap={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                fill
                src={src || "/placeholder.svg"}
                alt={title}
                className="object-contain rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
