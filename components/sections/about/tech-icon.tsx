"use client"

import { motion, useAnimation } from "framer-motion"
import Image from "next/image"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface TechIconProps {
  name: string
  icon: string
  delay?: number
  proficiency?: string
  description?: string
}

export function TechIcon({ name, icon, delay = 0, proficiency = "Experienced", description }: TechIconProps) {
  const controls = useAnimation()

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: delay,
              duration: 0.5,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            onHoverStart={() => controls.start("hover")}
            onHoverEnd={() => controls.start("initial")}
          >
            <motion.div
              className="relative w-12 h-12 cursor-pointer group"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: delay,
              }}
              whileHover={{
                scale: 1.1,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute -inset-2 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-500/20 to-blue-500/20 blur-xl transition-opacity duration-500"
                animate={controls}
                initial="initial"
                variants={{
                  initial: { scale: 0.8, opacity: 0 },
                  hover: { scale: 1, opacity: 1 },
                }}
              />
              <div className="relative w-full h-full p-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 transition-colors duration-200 group-hover:border-blue-500/50">
                <Image
                  src={icon || "/placeholder.svg"}
                  alt={name}
                  fill
                  className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </motion.div>
          </motion.div>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          sideOffset={8}
          className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-800 px-3 py-2 shadow-xl"
        >
          <div className="space-y-1">
            <p className="font-medium text-sm text-zinc-100">{name}</p>
            <p className="text-xs text-zinc-300">{proficiency}</p>
            {description && <p className="text-xs text-zinc-400 max-w-[200px]">{description}</p>}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

