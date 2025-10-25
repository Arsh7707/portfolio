"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    specialization: "Specialization in Software Systems",
    institution: "University of Victoria",
    location: "Victoria, BC",
    period: "Expected June 2027",
    achievements: [
      "Hackathon Winner - Uvic Inspire hackathon 2025",
      "Participant - nwHacks 2025",
      "Focus on software systems and creative technology applications",
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Software Engineering",
      "Web Development",
      "Database Systems",
      "Cloud Computing",
      "Game Development",
    ],
  },
]

export function EducationSection() {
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
    <section id="education" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-4xl md:text-5xl font-bold mb-16 text-center text-balance"
        >
          Education
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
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
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-balance">{edu.degree}</h3>
                        {edu.specialization && <p className="text-base text-primary mt-1">{edu.specialization}</p>}
                      </div>
                      <span className="text-sm text-muted-foreground">{edu.period}</span>
                    </div>
                    <p className="text-lg text-primary mb-1">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mb-4">{edu.location}</p>

                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="h-4 w-4 text-accent" />
                        <h4 className="font-semibold text-sm">Achievements</h4>
                      </div>
                      <ul className="space-y-1">
                        {edu.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            custom={index * 0.2 + i}
                            variants={achievementVariants}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span className="text-accent mt-1">•</span>
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2">Relevant Coursework</h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, i) => (
                          <span key={i} className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">
                            {course}
                          </span>
                        ))}
                      </div>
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
