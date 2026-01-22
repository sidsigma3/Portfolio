"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { TextReveal } from "@/components/text-reveal"
import { Marquee } from "@/components/marquee"

const skills = [
  "React", "Next.js", "TypeScript", "Node.js", "Machine Learning", "Python", 
  "Framer Motion", "Tailwind CSS", "MySql", "Figma" , "Vercel" , "Hostinger"
]

export function AboutSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const x = useTransform(scrollYProgress, [0, 1], [-100, 100])

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      {/* Skills marquee */}
      <div className="mb-24 -rotate-3">
        <Marquee speed={30} className="py-4 bg-primary text-primary-foreground">
          {skills.map((skill, i) => (
            <span key={i} className="mx-8 text-2xl font-mono font-bold">
              {skill} <span className="text-primary-foreground/50">•</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Image */}
          <motion.div
            className="relative"
            style={{ x }}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-card">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(115,200,175,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-shimmer" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  className="text-9xl font-mono font-bold text-primary/20"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <img src="/profile.jpeg" alt="Profile" className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </div>
            
            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-6 shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-mono font-bold text-primary">2+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </motion.div>
          </motion.div>

          {/* Right column - Content */}
          <div>
            <motion.span
              className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              About Me
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl font-mono font-bold mb-8">
              <TextReveal>
                Crafting Digital Experiences That Matter
              </TextReveal>
            </h2>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                {"I'm"} Full-stack developer with hands-on experience building scalable web and mobile applications across e-commerce, healthcare, AI,
                and fintech domains. Skilled in React, Node.js, Python, MySQL, and API integrations, with a strong focus on clean architecture,
                automation, and performance. 
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                viewport={{ once: true }}
              >
                Experienced in developing AI-driven systems using Vision APIs, LLMs, and real-time trading
                platforms with live market data. Known for delivering end-to-end solutions—from frontend interfaces to backend logic, databases,
                anddeployment.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                viewport={{ once: true }}
              >
                When {"I'm"} not coding, you can find me exploring new design trends, 
                contributing to open-source projects, or experimenting with 
                generative art and creative coding.
              </motion.p>
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              viewport={{ once: true }}
            >
              {[
                { value: "50+", label: "Projects" },
                { value: "30+", label: "Clients" },
                { value: "12", label: "Awards" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-mono font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
