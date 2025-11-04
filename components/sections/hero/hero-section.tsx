"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="min-h-screen bg-background" id="home">
      <div className="relative h-[calc(100vh-6rem)]">
        {/* Background gradient only */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/95 to-background z-10"></div>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-6 h-full flex items-center justify-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              <span className="text-blue-600 dark:text-blue-400">
                FastGuzo
              </span>{" "}
              — Travel Made Fast
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              FastGuzo helps you discover destinations, compare deals, and book flights, hotels and packages in minutes.
            </p>

            {/* Explore Trips CTA removed per user request */}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="absolute bottom-8 md:bottom-16 left-1/2 transform -translate-x-1/2 z-20"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
                className="bg-background/50 backdrop-blur-sm p-2 rounded-full border border-border/40 shadow-lg"
              >
                <ArrowDown className="w-6 h-6 text-blue-500 dark:text-blue-400" />
              </motion.div>
            </motion.div>
      </div>
    </section>
  );
}
