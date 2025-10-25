"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Trophy, Rocket } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "FundRaise Insight – AI Meeting Memory & Action Engine",
    description:
      "Hackathon-winning AI-powered meeting memory system that automates task extraction with real-time updates. Built a full-stack solution with React/Next.js frontend and cloud-based RESTful backend using OpenAI API and Nylas Webhooks.",
    image: "/ai-meeting-assistant-dashboard-with-task-managemen.jpg",
    technologies: ["Node.js", "Express.js", "MongoDB", "OpenAI API", "Nylas Webhooks", "REST APIs", "Next.js"],
    liveUrl: "https://devpost.com/software/team-9-fundraise?ref_content=my-projects-tab&ref_feature=my_projects",
    githubUrl: "https://devpost.com/software/team-9-fundraise?ref_content=my-projects-tab&ref_feature=my_projects",
    featured: true,
    award: "Hackathon Winner - Oct 2025",
  },
  {
    title: "AI Music SaaS Platform",
    description:
      "Full-stack SaaS application for AI-powered music generation. Implemented RabbitMQ-based job queues to process concurrent AI generation requests efficiently on AWS. Built with React frontend and FastAPI/C# backend for scalable performance.",
    image: "/ai-music-generation-interface-with-waveforms.jpg",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "BetterAuth",
      "C#",
      "FastAPI",
      "Modal",
      "Inngest",
      "Neon",
      "AWS S3",
      "RabbitMQ",
    ],
    liveUrl: "https://github.com/Arsh7707",
    githubUrl: "https://github.com/Arsh7707",
    featured: true,
  },
  {
    title: "AI Finance Platform",
    description:
      "Automated finance tracking SaaS with interactive dashboards for business users to explore AI-generated insights. Built modular React components and optimized complex SQL queries ensuring ACID compliance, boosting engagement by 25%.",
    image: "/finance-dashboard-with-analytics-and-charts.jpg",
    technologies: ["React", "Next.js", "Tailwind CSS", "Supabase", "Prisma", "Inngest", "PostgreSQL"],
    liveUrl: "https://github.com/Arsh7707/finance_platform",
    githubUrl: "https://github.com/Arsh7707/finance_platform",
    featured: false,
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const headingVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 100, scale: 0.95 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: custom * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  }

  return (
    <section id="projects" className="py-24 md:py-32 relative" ref={ref}>
      <div className="absolute inset-0 gaming-grid opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex items-center justify-center gap-4 mb-16"
        >
          <Rocket className="h-10 w-10 text-accent" />
          <h2 className="text-4xl md:text-5xl font-bold text-center text-balance">
            <span className="text-neon">Featured Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <Card className="overflow-hidden group hover:neon-glow transition-all duration-500 gaming-border bg-card/80 backdrop-blur-sm">
                <div className={`relative ${project.featured ? "h-80" : "h-64"} overflow-hidden`}>
                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    className="w-full h-full"
                  >
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {project.award && (
                    <motion.div
                      className="absolute top-4 right-4 gaming-border bg-accent/90 backdrop-blur-sm text-accent-foreground px-3 py-1 rounded-lg text-sm font-semibold flex items-center gap-2 neon-glow-accent"
                      animate={{
                        boxShadow: [
                          "0 0 20px oklch(0.75 0.3 330 / 0.5)",
                          "0 0 30px oklch(0.75 0.3 330 / 0.7)",
                          "0 0 20px oklch(0.75 0.3 330 / 0.5)",
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <Trophy className="h-4 w-4" />
                      {project.award}
                    </motion.div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-balance text-primary">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="text-xs gaming-border hover:neon-glow-secondary transition-all duration-300 bg-secondary/20 text-foreground border-secondary/50"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="default"
                      size="sm"
                      asChild
                      className="neon-glow hover:neon-glow transition-all duration-300"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        View Project
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="gaming-border hover:neon-glow transition-all duration-300 bg-transparent"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
