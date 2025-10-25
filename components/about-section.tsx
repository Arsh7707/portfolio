"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Cpu } from "lucide-react"

const skills = [
  "Python",
  "JavaScript",
  "C++",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "FastAPI",
  "TypeScript",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "Git",
  "CI/CD",
  "REST APIs",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Unity",
  "Figma",
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  }

  const headingVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: 0.2,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4 + custom * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  }

  return (
    <section id="about" className="py-24 md:py-32 relative" ref={ref}>
      <div className="absolute inset-0 gaming-grid opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={headingVariants} className="flex items-center gap-4 mb-8">
            <Code2 className="h-10 w-10 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              <span className="text-neon">About Me</span>
            </h2>
          </motion.div>

          <Card className="gaming-border p-8 md:p-12 bg-card/80 backdrop-blur-sm">
            <motion.div className="space-y-6">
              <motion.p
                variants={textVariants}
                custom={0}
                className="text-lg text-foreground leading-relaxed text-pretty"
              >
                I'm an innovative software developer blending creativity with technical precision, passionate about
                building tools that empower artists and storytellers. With hands-on experience in Python, CI/CD, and
                cloud-based automation, I bring a unique perspective from both game development and animation workflows.
              </motion.p>

              <motion.p
                variants={textVariants}
                custom={1}
                className="text-lg text-muted-foreground leading-relaxed text-pretty"
              >
                Currently pursuing my Bachelor of Science in Computer Science at the University of Victoria, I've
                developed scalable tools through academic projects and hackathons that enhance creativity,
                collaboration, and production efficiency. I'm eager to contribute to innovative teams building the
                future of creative technology.
              </motion.p>

              <div className="pt-6">
                <motion.div variants={textVariants} custom={2} className="flex items-center gap-3 mb-4">
                  <Cpu className="h-6 w-6 text-secondary" />
                  <h3 className="text-xl font-semibold text-secondary">Tech Stack</h3>
                </motion.div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.7 + index * 0.03,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Badge
                        variant="secondary"
                        className="text-sm px-3 py-1 gaming-border hover:neon-glow-secondary transition-all duration-300 cursor-pointer bg-secondary/20 text-foreground border-secondary/50"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
