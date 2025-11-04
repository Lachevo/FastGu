"use client"

import { MenuBar } from "@/components/menu-bar"
import { ThemeToggle } from "@/components/theme-toggle"
import { motion } from "framer-motion"
import Link from "next/link"
import { useTheme } from "next-themes"

const services = [
  {
    id: 1,
    title: "Flight Booking Services",
    description:
      "Travel agencies help clients book domestic and international flights at the best available rates. They manage seat reservations, ticket issuance, and itinerary adjustments.",
    tags: ["Flights", "Reservations"],
    image: "/services/flight.jpg",
  },
  {
    id: 2,
    title: "Hotel & Accommodation Booking",
    description:
      "They arrange hotel stays, resorts, lodges, or rental apartments based on the client’s budget and preferences. Some agencies also offer special discounts or package deals.",
    tags: ["Hotels", "Resorts"],
    image: "/services/hotels.jpg",
  },
  {
    id: 3,
    title: "Transportation & Car Rental",
    description:
      "Agencies coordinate local and international transport such as car rentals, airport transfers, and shuttle services to ensure smooth travel between destinations.",
    tags: ["Transfers", "Car Rental"],
    image: "/services/car.jpg",
  },
  {
    id: 4,
    title: "Tour Packages & Guided Tours",
    description:
      "They create custom or group tour packages that include sightseeing, meals, and accommodation. Some tours are themed (adventure, cultural, religious, etc.).",
    tags: ["Tours", "Guides"],
    image: "/services/tours.jpg",
  },
  {
    id: 5,
    title: "Visa & Passport Assistance",
    description:
      "Travel agencies guide travelers through the visa application process and help with document preparation, appointment booking, and other related paperwork.",
    tags: ["Visa", "Documentation"],
    image: "/services/visa.jpg",
  },
  {
    id: 6,
    title: "Corporate & Business Travel",
    description:
      "For companies, they manage employee travel, meetings, conferences, and events — often with tailored business travel plans and reporting tools.",
    tags: ["Corporate", "Business"],
    image: "/services/corporate.jpg",
  },
  {
    id: 7,
    title: "Holiday & Honeymoon Packages",
    description:
      "Special packages designed for families, couples, or newlyweds, including romantic destinations, luxury stays, and activities.",
    tags: ["Honeymoon", "Family"],
    image: "/services/honeymoon.jpg",
  },
  {
    id: 8,
    title: "Travel Insurance",
    description:
      "They provide or facilitate travel insurance coverage to protect against trip cancellations, lost luggage, medical emergencies, or travel delays.",
    tags: ["Insurance", "Protection"],
    image: "/services/insurance.jpg",
  },
  {
    id: 9,
    title: "Customer Support & Travel Consultation",
    description:
      "Travel agencies offer expert advice, destination information, and 24/7 support for booking changes or travel emergencies.",
    tags: ["Support", "Consultation"],
    image: "/services/support.jpg",
  },
  {
    id: 10,
    title: "Cruise & Adventure Travel Booking",
    description:
      "Agencies organize cruise vacations and adventure experiences like safaris, hiking tours, or diving trips for those seeking unique travel options.",
    tags: ["Cruises", "Adventure"],
    image: "/services/cruise.jpg",
  },
]

export default function ServicesPage() {
  const { theme } = useTheme()
  const isDarkTheme = theme === "dark"

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/" className="text-3xl font-bold">
            FastGuzo
          </Link>
        </motion.div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </header>

      {/* Services Section */}
      <main className="flex-1 container mx-auto px-6 py-12 mb-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Services</h1>
          <p className="text-xl text-muted-foreground">What FastGuzo does best — services to plan, book and protect your travel.</p>
        </motion.div>

        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={container} initial="hidden" animate="show">
          {services.map((service) => (
            <motion.div key={service.id} variants={item} whileHover={{ y: -10, transition: { duration: 0.2 } }} className="bg-card rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-video overflow-hidden">
                <img src={service.image || "/placeholder.svg"} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, index) => (
                    <span key={index} className={`text-xs px-2 py-1 rounded-full ${isDarkTheme ? "bg-blue-900/30 text-blue-400" : "bg-blue-100 text-blue-800"}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <MenuBar />
      </div>
    </div>
  )
}
