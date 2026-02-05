"use client"

import { motion } from "framer-motion"
import { ProjectCard } from "@/components/project-card"
import { TextReveal } from "@/components/text-reveal"

const projects = [
  {
    title: "India Pulse – Geolocation News Platform",
    category: "Full-Stack / Maps / Data Visualization",
    image: "/pulse-pic.png",
    link: "https://india-pulse-front.vercel.app/",
  },

   {
    title: "Collaborative Filtering Movie Recommender",
    category: "Machine Learning / Recommendation Engine",
    image: "/movie-pic.png",
    link:"https://movie-recommend-frontend-two.vercel.app/"
  },
  {
    title: "Private Memory Chat Application",
    category: "System Design / Privacy-Focused Architecture",
    image: "/chat-app.png",
     link:"https://movie-recommend-frontend-two.vercel.app/"
  },
 
  {
    title: "Hobby-Based Career Recommendation System",
    category: "AI / Decision Systems",
    image: "/career-recommend.png",
     link:"https://movie-recommend-frontend-two.vercel.app/"
  },
]


export function ProjectsSection() {
  return (
    <section className="py-32 relative" id="work">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <motion.span
              className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Selected Work
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-mono font-bold">
              <TextReveal>Featured Projects</TextReveal>
            </h2>
          </div>
          <motion.p
            className="max-w-md text-muted-foreground mt-6 md:mt-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            A curated selection of projects that showcase my expertise in creating 
            immersive digital experiences.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              category={project.category}
              image={project.image}
              index={index}
              link={project.link}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <button 
            className="group inline-flex items-center gap-2 text-lg font-mono text-foreground hover:text-primary transition-colors"
            data-cursor-hover
          >
            View All Projects
            <motion.span
              className="inline-block"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
