"use client"

import { motion } from "framer-motion"

export function Spotlight() {
  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[200%]"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(0,255,255,0.1) 60deg, transparent 120deg)",
          filter: "blur(80px)",
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
    </div>
  )
}
