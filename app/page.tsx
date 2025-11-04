"use client";

import { MenuBar } from "@/components/menu-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { MouseMoveEffect } from "@/components/mouse-move-effect";
import { AnimatedMenuWidget } from "@/components/animated-menu-widget";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { AboutSection } from "@/components/sections/about/about-section";
import { ExperienceSection } from "@/components/sections/experience/experience-section";
import { ProjectsSection } from "@/components/sections/projects/projects-section";
import { ContactSection } from "@/components/sections/contact/contact-section";
import { CursorTrackingLogo } from "@/components/cursor-tracking-logo";
import { useRef, useState, useEffect } from "react";
import { Power, Minus, Plus } from "lucide-react";

export default function Page() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [bootState, setBootState] = useState<'off' | 'booting' | 'on'>('off');
  const [brightness, setBrightness] = useState(80);

  // Load brightness from localStorage on mount
  useEffect(() => {
    const savedBrightness = localStorage.getItem('brightness');
    if (savedBrightness) {
      setBrightness(parseInt(savedBrightness));
    }
  }, []);

  // Apply brightness to the document and save to localStorage
  useEffect(() => {
    document.documentElement.style.filter = `brightness(${brightness}%)`;
    localStorage.setItem('brightness', brightness.toString());
  }, [brightness]);

  const increaseBrightness = () => {
    setBrightness(prev => Math.min(prev + 10, 120));
  };

  const decreaseBrightness = () => {
    setBrightness(prev => Math.max(prev - 10, 30));
  };

  const handlePowerOn = () => {
    setBootState('booting');
    // Simulate boot process
    setTimeout(() => {
      setBootState('on');
    }, 3000);
  };

  // Brightness Control Component
  const BrightnessControl = () => (
    <div className="flex items-center gap-1 px-3 py-2 rounded-full backdrop-blur-md border bg-background/80 border-border">
      <button 
        onClick={decreaseBrightness}
        className="p-1 rounded transition-all duration-150 hover:scale-105 hover:bg-muted text-foreground" 
        title="Decrease brightness"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="text-xs font-mono px-2 text-foreground min-w-[3rem] text-center">
        {brightness}%
      </span>
      <button 
        onClick={increaseBrightness}
        className="p-1 rounded transition-all duration-150 hover:scale-105 hover:bg-muted text-foreground" 
        title="Increase brightness"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );

  // Boot screen component
  if (bootState === 'off') {
    return (
      <div className="min-h-screen flex items-center justify-center boot-bg relative overflow-hidden">
        {/* Controls in top right */}
        <div className="absolute top-6 right-6 z-10 flex items-center gap-4">
          <BrightnessControl />
          <ThemeToggle />
        </div>

        {/* Animated background grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="text-center space-y-8 z-10 boot-animation group">
          {/* Computer Icon */}
          <div className="flex justify-center">
            <div className="relative animate-in slide-in-from-top-4 duration-700 delay-200 ease-out">
              <div className="desktop-monitor w-48 h-36 rounded-lg border-4 transition-all duration-500 ease-out border-[#096B90] relative">
                <div className="desktop-screen w-full h-full rounded bg-gradient-to-b transition-all duration-500 ease-out from-transparent to-transparent">
                  <div className="w-full h-8 bg-gradient-to-b from-white/10 to-transparent rounded-t transition-all duration-300"></div>
                </div>
              </div>
              <div className="desktop-stand w-16 h-6 bg-[#096B90] mx-auto rounded-b transition-all duration-300"></div>
              <div className="desktop-base w-24 h-2 bg-[#042B44] mx-auto rounded-full transition-all duration-300"></div>
              {/* Screen dot - initially outside the desktop icon, moves inside on power button hover */}
              <div className="computer-screen-dot absolute w-2 h-2 rounded-full transition-all duration-300 bg-[#042B44] -bottom-0 -right-0"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-lg blur-xl animate-pulse"></div>
            </div>
          </div>

          {/* OS Branding */}
          <div className="space-y-3">
            <h1 className="text-6xl font-bold text-foreground tracking-wide font-sans">
              FastGuzo
            </h1>
            <p className="text-2xl text-muted-foreground font-normal font-sans">
              Travel Operating System
            </p>
            <p className="text-sm text-muted-foreground font-light font-sans">
              Explore • Book • Go
            </p>
          </div>

          {/* Power Button */}
          <div className="pt-4">
            <div className="animate-in slide-in-from-bottom-4 duration-700 delay-600 ease-out">
              <button 
                onClick={handlePowerOn}
                className="power-btn relative px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 ease-out transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none bg-gradient-to-r from-primary/90 to-primary text-primary-foreground hover:shadow-lg dark:from-gray-700 dark:to-gray-900 dark:text-white font-sans"
              >
                <div className="flex items-center gap-3">
                  <Power className="w-6 h-6 transition-transform duration-300 ease-out" />
                  <span>Power On</span>
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#096B90] to-[#71B7D5] transition-opacity duration-300 blur opacity-0 hover:opacity-20"></div>
              </button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mt-4 font-light font-sans">
            Click to boot into the desktop experience
          </p>
        </div>
      </div>
    );
  }

  // Loading screen component
  if (bootState === 'booting') {
    return (
      <div className="min-h-screen flex items-center justify-center boot-bg relative overflow-hidden">
        {/* Controls in top right */}
        <div className="absolute top-6 right-6 z-10 flex items-center gap-4">
          <BrightnessControl />
          <ThemeToggle />
        </div>

        <div className="text-center space-y-8 z-10 boot-animation">
          {/* Computer Icon */}
          <div className="flex justify-center">
            <div className="relative animate-in slide-in-from-top-4 duration-700 delay-200 ease-out">
              <div className="w-32 h-24 rounded-lg border-2 transition-all duration-500 ease-out border-primary animate-pulse">
                <div className="w-full h-full rounded bg-gradient-to-b transition-all duration-500 ease-out from-transparent to-transparent">
                  <div className="w-full h-5 bg-gradient-to-b from-white/10 to-transparent rounded-t transition-all duration-300"></div>
                  <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full transition-all duration-300 bg-primary/80"></div>
                </div>
              </div>
              <div className="w-10 h-4 bg-primary mx-auto rounded-b transition-all duration-300"></div>
              <div className="w-16 h-1 bg-primary/60 mx-auto rounded-full transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent rounded-lg blur-xl animate-pulse"></div>
            </div>
          </div>

          {/* OS Branding */}
            <div className="space-y-2">
            <h1 className="text-4xl font-light text-foreground tracking-wide font-sans">
              FastGuzo
            </h1>
            <p className="text-sm text-muted-foreground font-light font-sans">v1.0</p>
          </div>

          {/* Loading Progress */}
          <div className="space-y-6 w-80">
            <div className="space-y-2">
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full progress-bar origin-left"></div>
              </div>
            </div>

            {/* Loading Messages */}
            <div className="space-y-2 text-sm text-muted-foreground font-light font-sans">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full dot-pulse-1"></div>
                <span>Initializing desktop environment...</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full dot-pulse-2"></div>
                <span>Loading user profile...</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-1 h-1 bg-primary rounded-full dot-pulse-3"></div>
                <span>Preparing workspace...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main site page
  return (
    <div className="relative">
      {/* Boot Screen Reset Button - for testing purposes */}
      <button
        onClick={() => setBootState('off')}
        className="fixed bottom-4 left-4 z-50 bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1 rounded-full text-xs transition-all duration-200 opacity-50 hover:opacity-100"
        title="Reset to boot screen"
      >
        ⟲ Boot Screen
      </button>

      {/* Mouse Move Effect */}
      <MouseMoveEffect />

      {/* Floating Menu Widget */}
      <AnimatedMenuWidget />

      {/* Header */}
      <header className="bg-background/80 backdrop-blur-md z-50 border-b border-border/40">
        <div className="container mx-auto">
          <div className="flex flex-col items-center py-4">
            {/* Logo positioned absolutely to not disrupt layout */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <CursorTrackingLogo trackingRef={heroRef as React.RefObject<HTMLElement>} />
            </div>
            {/* Controls */}
            <div className="flex items-center gap-4">
              <BrightnessControl />
              <ThemeToggle />
            </div>
            <nav className="mt-4">
              <MenuBar />
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div ref={heroRef}>
        <HeroSection />
      </div>

      {/* About Section */}
      <section id="about">
        <AboutSection />
      </section>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Experience Section */}
      <section id="experience">
        <ExperienceSection />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <ContactSection />
      </section>
    </div>
  );
}
