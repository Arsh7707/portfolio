"use client"

import { motion } from "framer-motion"

export function LensFlare() {
  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,255,255,0.3) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: ["-20%", "120%"],
          y: ["-20%", "120%"],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,0,255,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={{
          x: ["120%", "-20%"],
          y: ["120%", "-20%"],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
    </div>
  )
}
