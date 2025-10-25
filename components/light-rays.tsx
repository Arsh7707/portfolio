"use client"

import { motion } from "framer-motion"

export function LightRays() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden opacity-30">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute top-0 left-1/2 w-1 h-full origin-top"
          style={{
            background: "linear-gradient(to bottom, rgba(0,255,255,0.3), transparent)",
            transform: `rotate(${i * 45}deg)`,
          }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scaleY: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  )
}
