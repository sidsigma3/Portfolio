"use client"

import { motion } from "framer-motion"
import { TextReveal } from "@/components/text-reveal"

const experiences = [
  {
    period: "2023 — Present",
    role: "Senior Creative Developer",
    company: "Studio Zero",
    description: "Leading development of award-winning digital experiences for global brands. Specializing in WebGL, 3D graphics, and interactive storytelling.",
    skills: ["React", "Three.js", "WebGL", "GSAP"],
  },
  {
    period: "2021 — 2023",
    role: "Full Stack Developer",
    company: "Vercel",
    description: "Built and scaled developer tools and infrastructure. Contributed to open-source projects and helped shape the future of web development.",
    skills: ["Next.js", "TypeScript", "Node.js", "Edge Functions"],
  },
  {
    period: "2019 — 2021",
    role: "Frontend Developer",
    company: "Spotify",
    description: "Developed new features for the web player and internal tools. Focused on performance optimization and accessibility.",
    skills: ["React", "Redux", "GraphQL", "CSS-in-JS"],
  },
]

export function ExperienceSection() {
  return (
    <section className="py-32 relative bg-card/50" id="experience">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Experience
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-mono font-bold">
            <TextReveal>Where I Have Worked</TextReveal>
          </h2>
        </div>

        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              className="group relative py-12 border-t border-border last:border-b"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              data-cursor-hover
            >
              <div className="grid md:grid-cols-[200px,1fr] gap-6 md:gap-12">
                <div className="text-muted-foreground font-mono text-sm">
                  {exp.period}
                </div>
                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-mono font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                    </div>
                    <motion.div
                      className="hidden md:flex w-12 h-12 rounded-full border border-border items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </motion.div>
                  </div>
                  <p className="text-muted-foreground mb-6 max-w-2xl">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-mono"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
