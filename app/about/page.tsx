"use client"; // Must be the first line, no blank lines above

import { MenuBar } from "@/components/menu-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";

// Inline SVG icons
function IconPlane(props: { className?: string }) { /* ... your existing code ... */ }
function IconBed(props: { className?: string }) { /* ... */ }
function IconMapPin(props: { className?: string }) { /* ... */ }
function IconLight(props: { className?: string }) { /* ... */ }
function IconStar(props: { className?: string }) { /* ... */ }
function IconHeart(props: { className?: string }) { /* ... */ }
function IconKey(props: { className?: string }) { /* ... */ }
function IconGlobe(props: { className?: string }) { /* ... */ }

export default function AboutPage() {
  const { theme } = useTheme();
  const isDarkTheme = theme === "dark";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Link href="/" className="text-3xl font-bold">
            FastGuzo
          </Link>
        </motion.div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-16 mb-24">
        <div className="max-w-3xl mx-auto space-y-10">
          <h1 className="text-4xl md:text-5xl font-bold">About FastGuzo</h1>

          <section className="prose lg:prose-lg dark:prose-invert max-w-none text-lg text-muted-foreground leading-relaxed space-y-6">
            <p>
              FastGuzo is a forward-thinking travel agency that leverages modern web design and personalized service to craft unforgettable journeys.
            </p>
            <p>
              Our team partners with local providers to deliver safe, sustainable, and culturally immersive itineraries.
            </p>
            <p>
              Whether you want a last-minute weekend getaway or a multi-week bespoke itinerary, FastGuzo designs travel with heart, expertise, and attention to detail.
            </p>
          </section>

          <div className="space-y-6">
            <div>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                  <IconStar className="w-6 h-6 text-blue-600" />
                </motion.span>
                What We Offer
              </h3>
              <ul className="mt-2 list-disc list-inside space-y-1">
                <li>Flight Bookings</li>
                <li>Hotel Reservations</li>
                <li>Tour Packages</li>
                <li>Car Rentals & Transfers</li>
                <li>Visa & Travel Assistance</li>
                <li>Corporate Travel Solutions</li>
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                  <IconLight className="w-6 h-6 text-blue-600" />
                </motion.span>
                Our Vision
              </h3>
              <p className="mt-3">
                To become Ethiopia’s leading travel agency and a global name recognized for excellence, innovation, and trusted service.
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                  <IconHeart className="w-6 h-6 text-blue-600" />
                </motion.span>
                Our Mission
              </h3>
              <p className="mt-3">
                To make travel simple, affordable, and inspiring by offering exceptional service, transparent pricing, and reliable support.
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
                  <IconKey className="w-6 h-6 text-blue-600" />
                </motion.span>
                Core Values
              </h3>
              <ul className="mt-3 list-disc list-inside space-y-1">
                <li>Customer First</li>
                <li>Integrity</li>
                <li>Innovation</li>
                <li>Excellence</li>
                <li>Passion for Travel</li>
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-3 text-xl font-semibold">
                <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                  <IconGlobe className="w-6 h-6 text-blue-600" />
                </motion.span>
                Why Choose FastGuzo?
              </h3>
              <p className="mt-3">
                Expert consultants, top partnerships, 24/7 support, and fully customized travel plans.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Menu */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <MenuBar />
      </div>
    </div>
  );
}
