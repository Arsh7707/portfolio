"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Software Developer Intern",
    company: "LK Technologies Inc",
    period: "May 2025 - Aug 2025",
    location: "Remote",
    description:
      "Designed and maintained RESTful APIs using .NET and Python microservices, integrating with distributed datasets.",
    achievements: [
      "Built Java-based automation scripts to monitor system performance, cutting manual testing effort by 40%",
      "Integrated RabbitMQ message broker for asynchronous task queues, supporting real-time data retrieval and analysis",
      "Translated user requirements into technical specifications by developing RESTful APIs that integrated distributed data into a frontend dashboard",
      "Applied Agile/Scrum practices through sprint planning, Jira task management, and daily stand-ups to deliver new features 30% faster",
      "Implemented JWT-based authentication with role-based access control and input validation to address security vulnerabilities",
    ],
    technologies: [".NET", "Python", "Java", "RabbitMQ", "REST APIs", "JWT", "Agile/Scrum", "Jira"],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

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
        delay: custom * 0.2,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  }

  const achievementVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (custom: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: custom * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  }

  return (
    <section id="experience" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-4xl md:text-5xl font-bold mb-16 text-center text-balance"
        >
          Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <Card className="p-6 md:p-8 hover:shadow-lg transition-shadow duration-300 bg-card/80 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl md:text-2xl font-bold">{exp.title}</h3>
                      <span className="text-sm text-muted-foreground">{exp.period}</span>
                    </div>
                    <p className="text-lg text-primary mb-1">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-3">{exp.location}</p>
                    <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>

                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          custom={index * 0.2 + i}
                          variants={achievementVariants}
                          initial="hidden"
                          animate={isInView ? "visible" : "hidden"}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-accent mt-1">•</span>
                          <span className="text-pretty">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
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
