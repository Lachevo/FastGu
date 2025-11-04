"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, Home, Briefcase, User, Mail } from "lucide-react"

const menuItems = [
  { icon: Home, color: "text-blue-500 dark:text-blue-400", label: "Home", href: "#home" },
  { icon: Briefcase, color: "text-orange-500 dark:text-orange-400", label: "Services", href: "#services" },
  { icon: User, color: "text-green-500 dark:text-green-400", label: "About", href: "#about" },
  { icon: Mail, color: "text-red-500 dark:text-red-400", label: "Contact", href: "#contact" },
]

export function AnimatedMenuWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [showWidget, setShowWidget] = useState(false)

  // Track scroll position to show/hide the widget
  useEffect(() => {
    const handleScroll = () => {
      // Show widget when scrolled past 100vh (first screen)
      setShowWidget(window.scrollY > window.innerHeight)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  const handleItemClick = (href: string) => {
    setIsOpen(false)

    // Smooth scroll to the section
    const element = document.querySelector(href)
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  if (!showWidget) return null

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 flex flex-col items-center space-y-4"
          >
            {menuItems.map((item, index) => (
              <motion.button
                key={index}
                className={`group flex h-12 w-12 items-center justify-center rounded-full bg-background border border-border/40 backdrop-blur-sm shadow-lg transition-colors hover:bg-accent ${item.color}`}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleItemClick(item.href)}
                aria-label={item.label}
              >
                <item.icon size={20} />
                <span className="absolute right-14 bg-background border border-border/40 px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
  className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 dark:bg-blue-500 text-white shadow-lg transition-colors hover:bg-blue-700 dark:hover:bg-blue-600"
        onClick={toggleMenu}
        animate={{ rotate: isOpen ? 45 : 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X size={24} /> : <Plus size={24} />}
      </motion.button>
    </div>
  )
}

