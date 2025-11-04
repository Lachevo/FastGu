"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ProjectCard } from "./project-card";
import { projects as allProjects } from "@/data/projects";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { TechBadge } from "./tech-badge";
import { ExternalLink } from "lucide-react";

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bgColor, setBgColor] = useState("rgba(187, 172, 175, 0.125)"); // Initial fallback
  const [filteredProjects, setFilteredProjects] = useState(allProjects);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Convert hex to rgba with low opacity
  const hexToRgba = (hex: string, alpha: number) => {
    const r = Number.parseInt(hex.slice(1, 3), 16);
    const g = Number.parseInt(hex.slice(3, 5), 16);
    const b = Number.parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Background color transition for projects section
  const backgroundColor = useTransform(
    scrollYProgress,
    filteredProjects.map((_, i) => i * (1 / filteredProjects.length)),
    filteredProjects.map((project) => hexToRgba(project.color, 0.5))
  );

  // Subscribe to backgroundColor changes and update state
  useEffect(() => {
    const unsubscribe = backgroundColor.onChange((color) => {
      setBgColor(color);
    });
    return () => unsubscribe();
  }, [backgroundColor]); // Removed filteredProjects from dependencies

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen transition-colors duration-500 ease-in-out"
      style={{ backgroundColor: bgColor }}
      id="services"
    >
      {/* Section Header */}
      <div className="container mx-auto px-6 pt-20 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">002. Services</h2>
        </motion.div>
      </div>

      {/* Projects (desktop + mobile use same ProjectCard so stacking/sticky behavior matches) */}
      <div>
        {filteredProjects.map((project, i) => {
          // Use a consistent targetScale so cards keep the same visual width/size
          // (previous formula produced varying scales and made some cards look narrower)
          const targetScale = 0.98;
          return (
            <ProjectCard
              key={project.id}
              i={i}
              image={project.src}
              {...project}
              category={project.category as any}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
