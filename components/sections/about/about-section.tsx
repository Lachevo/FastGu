"use client";

import { motion } from "framer-motion";
import Link from "next/link";

// Inline SVG icons to avoid runtime import issues with external icon packages.
function IconPlane(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={props.className}>
      <path d="M2 12s4-1 6-1 6 1 8 1 6-1 6-1-2 3-6 4-8 1-8 1-4-1-6-2-2-2-2-2z" />
      <path d="M10 3v7l4 2" />
    </svg>
  );
}

function IconStar(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={props.className}>
      <path d="M12 .587l3.668 7.431L24 9.582l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.429 0 9.582l8.332-1.564L12 .587z" />
    </svg>
  );
}

function IconLight(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={props.className}>
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M4.93 19.07l1.41-1.41" />
      <path d="M17.66 6.34l1.41-1.41" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function IconHeart(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={props.className}>
      <path d="M12 21s-8-5.333-8-10a4 4 0 0 1 8-2 4 4 0 0 1 8 2c0 4.667-8 10-8 10z" />
    </svg>
  );
}

function IconKey(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={props.className}>
      <path d="M3 11a6 6 0 1 1 8.485 5.485L21 21l-2 2-5.515-5.515A6 6 0 0 1 3 11z" />
      <circle cx="7" cy="11" r="1" />
    </svg>
  );
}

function IconGlobe(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={props.className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 0 20" />
    </svg>
  );
}

// const companies = [
//   {
//     name: "Freelance",
//     color: "text-blue-400",
//   },
//   {
//     name: "Social platforms",
//     color: "text-blue-400",
//   },
//   {
//     name: "E-commerce solutions",
//     color: "text-blue-400",
//   },
//   {
//     name: "Inventory systems",
//     color: "text-blue-400",
//   },
// ]

// const currentCompany = {
//   name: "Zare Innovations",
//   color: "text-blue-400",
// }

export function AboutSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-background/80 backdrop-blur-md py-20 mb-32">
      <div className="container mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto space-y-10"
        >
          {/* Section Title */}
          <motion.h2 variants={item} className="text-4xl md:text-5xl font-bold mb-10">
            001. About Us
          </motion.h2>

          <motion.div variants={item} className="prose lg:prose-lg dark:prose-invert max-w-none text-lg text-muted-foreground leading-relaxed space-y-6">
            <p>
              Welcome to FastGuzo, a modern travel agency built for dreamers, explorers, and adventurers who believe the world is meant to be discovered.
              At FastGuzo, we don’t just book trips — we create unforgettable travel experiences that connect people, cultures, and destinations.
            </p>

            <h3 className="flex items-center gap-3 text-xl font-semibold mt-8 mb-2">
              <motion.span
                aria-hidden
                className="inline-flex"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <IconPlane className="w-6 h-6 text-blue-500" />
              </motion.span>
              Who We Are
            </h3>

            <p>
              FastGuzo was founded with one clear goal: to make travel faster, easier, and more enjoyable for everyone.
              Whether you’re planning a quick weekend getaway, a family vacation, or an international business trip, our team is here to help you from start to finish.
              We combine modern technology, local expertise, and personalized customer care to ensure that every journey runs smoothly — from the moment you plan it until you return home.
            </p>

            <h3 className="flex items-center gap-3 text-xl font-semibold mt-8 mb-2">
              <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <IconStar className="w-6 h-6 text-blue-500" />
              </motion.span>
              What We Offer
            </h3>
            <p>We provide a wide range of services designed to meet all your travel needs, including:</p>
            <ul>
              <li><strong>Flight Bookings:</strong> Domestic and international ticketing with top airlines.</li>
              <li><strong>Hotel Reservations:</strong> Comfortable stays at trusted hotels and resorts.</li>
              <li><strong>Tour Packages:</strong> Tailored local and international holiday packages for individuals, families, and groups.</li>
              <li><strong>Car Rentals & Transfers:</strong> Safe and reliable transportation wherever you go.</li>
              <li><strong>Visa & Travel Assistance:</strong> Hassle-free support for documentation and travel requirements.</li>
              <li><strong>Corporate Travel Solutions:</strong> Streamlined services for business travelers and organizations.</li>
            </ul>

            <h3 className="flex items-center gap-3 text-xl font-semibold mt-8 mb-2">
              <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                <IconLight className="w-6 h-6 text-blue-500" />
              </motion.span>
              Our Vision
            </h3>
            <p>
              To become Ethiopia’s leading travel agency and a global name recognized for excellence, innovation, and trusted service — helping travelers explore the world with confidence and joy.
            </p>

            <h3 className="flex items-center gap-3 text-xl font-semibold mt-8 mb-2">
              <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
                <IconHeart className="w-6 h-6 text-blue-500" />
              </motion.span>
              Our Mission
            </h3>
            <p>
              To make travel simple, affordable, and inspiring by offering exceptional service, transparent pricing, and reliable support — every step of the way.
            </p>

            <h3 className="flex items-center gap-3 text-xl font-semibold mt-8 mb-2">
              <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
                <IconKey className="w-6 h-6 text-blue-500" />
              </motion.span>
              Our Core Values
            </h3>
            <ul>
              <li><strong>Customer First:</strong> Your satisfaction is at the heart of everything we do.</li>
              <li><strong>Integrity:</strong> We believe in honesty, transparency, and trust.</li>
              <li><strong>Innovation:</strong> We embrace technology to make travel faster and smarter.</li>
              <li><strong>Excellence:</strong> We aim for quality in every service we provide.</li>
              <li><strong>Passion for Travel:</strong> We love what we do, and it shows in every journey we plan.</li>
            </ul>

            <h3 className="flex items-center gap-3 text-xl font-semibold mt-8 mb-2">
              <motion.span aria-hidden className="inline-flex" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                <IconGlobe className="w-6 h-6 text-blue-500" />
              </motion.span>
              Why Choose FastGuzo?
            </h3>
            <p>
              Expert travel consultants with years of experience.
              Partnerships with top airlines, hotels, and tour operators.
              24/7 customer support — wherever your journey takes you.
              Customized travel plans for every style and budget.
            </p>

            <p>
              At FastGuzo, we’re not just your travel agency — we’re your travel partner.
              We believe that every trip should be an opportunity to explore, learn, and create memories that last a lifetime.
              Let us take care of the planning, so all you have to do is pack your bags and enjoy the ride.
            </p>

            <p className="font-semibold">FastGuzo – Travel Fast. Travel Smart. Travel Happy.</p>

            <div className="mt-6">
              {/* Scroll to services section on the main page */}
              <Link href="/#services" className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
                See all services
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
