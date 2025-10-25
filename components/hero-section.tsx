"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Play } from "lucide-react"
import { useRef, useState } from "react"
import { FilmGrain } from "./film-grain"
import { Vignette } from "./vignette"
import { LensFlare } from "./lens-flare"
import { Spotlight } from "./spotlight"
import { LightRays } from "./light-rays"
import { FloatingParticles } from "./floating-particles"

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [showTitle, setShowTitle] = useState(false)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  const scrollToAbout = () => {
    const element = document.querySelector("#about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  useState(() => {
    setTimeout(() => setShowTitle(true), 500)
  })

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <FilmGrain />
      <Vignette />
      <LensFlare />
      <Spotlight />
      <LightRays />
      <FloatingParticles />

      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-black via-primary/5 to-black"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <div className="absolute inset-0 gaming-grid opacity-20" />
      </div>

      <motion.div style={{ y, opacity }} className="container mx-auto px-6 text-center z-10 perspective-1000">
        {/* Chain attachments */}
        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: showTitle ? 1 : 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute left-1/4 top-0 w-1 h-32 bg-gradient-to-b from-muted-foreground/50 to-transparent origin-top"
            style={{ transformStyle: "preserve-3d" }}
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: showTitle ? 1 : 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            className="absolute right-1/4 top-0 w-1 h-32 bg-gradient-to-b from-muted-foreground/50 to-transparent origin-top"
            style={{ transformStyle: "preserve-3d" }}
          />
        </div>

        <motion.div
          initial={{ y: -200, rotateX: -90, opacity: 0 }}
          animate={{
            y: showTitle ? 0 : -200,
            rotateX: showTitle ? 0 : -90,
            opacity: showTitle ? 1 : 0,
          }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          className="relative mx-auto max-w-4xl"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "top center",
          }}
        >
          <motion.div
            animate={{
              rotateY: [-1, 1, -1],
              rotateX: [-0.5, 0.5, -0.5],
            }}
            transition={{
              duration: 6,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="gaming-border p-12 bg-black/80 backdrop-blur-xl rounded-lg shadow-2xl relative"
            style={{
              transformStyle: "preserve-3d",
              boxShadow:
                "0 0 80px rgba(0,255,255,0.3), 0 0 120px rgba(255,0,255,0.2), inset 0 0 40px rgba(0,255,255,0.1)",
            }}
          >
            {/* Corner bolts */}
            {[
              { top: "1rem", left: "1rem" },
              { top: "1rem", right: "1rem" },
              { bottom: "1rem", left: "1rem" },
              { bottom: "1rem", right: "1rem" },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 rounded-full bg-muted-foreground/50 border-2 border-muted-foreground"
                style={pos}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: i * 0.5 }}
              />
            ))}

            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6 relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              <span
                className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-cyan-500"
                style={{ transform: "translate(-2px, -2px)" }}
              >
                ARSHJOT
              </span>
              <span
                className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-magenta-500 to-magenta-500"
                style={{ transform: "translate(2px, 2px)" }}
              >
                ARSHJOT
              </span>
              <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                ARSHJOT
              </span>
            </motion.h1>

            <motion.div
              className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent mb-6"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 2 }}
            />

            <motion.p
              className="text-2xl md:text-3xl font-mono text-primary mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.2 }}
            >
              &lt;SOFTWARE DEVELOPER /&gt;
            </motion.p>

            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.4 }}
            >
              Crafting Digital Experiences Through Code
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
          className="flex gap-6 justify-center pt-12"
        >
          <motion.button
            onClick={scrollToAbout}
            className="group relative px-10 py-4 rounded-lg font-bold text-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-100 group-hover:opacity-0 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-accent via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10 flex items-center gap-2">
              <Play className="h-5 w-5" />
              WATCH MY WORK
            </span>
          </motion.button>

          <motion.button
            className="gaming-border px-10 py-4 rounded-lg font-bold text-lg bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,255,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            CONTACT
          </motion.button>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 3.2 }}
          onClick={scrollToAbout}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          aria-label="Scroll to about section"
        >
          <motion.div
            className="flex flex-col items-center gap-2"
            animate={{
              y: [0, 15, 0],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <span className="text-xs font-mono text-primary uppercase tracking-wider">Scroll</span>
            <motion.div
              animate={{
                filter: [
                  "drop-shadow(0 0 5px oklch(0.7 0.25 195))",
                  "drop-shadow(0 0 20px oklch(0.7 0.25 195))",
                  "drop-shadow(0 0 5px oklch(0.7 0.25 195))",
                ],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <ArrowDown className="h-6 w-6 text-primary" />
            </motion.div>
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  )
}
