"use client"

import { motion } from "framer-motion"

interface TechBadgeProps {
  technology: string
}

/**
 * TechBadge component for displaying technology tags
 * with hover animation
 */
export function TechBadge({ technology }: TechBadgeProps) {
  return (
    <motion.span
      whileHover={{ y: -2 }}
  className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
    >
      {technology}
    </motion.span>
  )
}

