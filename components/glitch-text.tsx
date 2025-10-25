"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface GlitchTextProps {
  children: string
  className?: string
}

export function GlitchText({ children, className = "" }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        className="relative z-10"
        animate={
          isGlitching
            ? {
                x: [0, -2, 2, -2, 0],
                textShadow: [
                  "0 0 0 transparent",
                  "2px 0 0 oklch(0.7 0.25 195), -2px 0 0 oklch(0.65 0.28 310)",
                  "-2px 0 0 oklch(0.7 0.25 195), 2px 0 0 oklch(0.65 0.28 310)",
                  "2px 0 0 oklch(0.7 0.25 195), -2px 0 0 oklch(0.65 0.28 310)",
                  "0 0 0 transparent",
                ],
              }
            : {}
        }
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
    </div>
  )
}
