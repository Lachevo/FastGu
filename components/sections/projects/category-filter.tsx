"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "AI/ML", "FullStack", "Front-end", "Back-end"];

export function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-background/80 backdrop-blur-md px-6 py-3 rounded-full border border-border/40 shadow-lg"
    >
      <div className="flex gap-2 p-1 rounded-lg">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
              activeCategory === category
                ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeCategory"
                className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-full"
                transition={{ type: "spring", duration: 0.5 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
