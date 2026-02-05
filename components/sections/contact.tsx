"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { TextReveal, CharReveal } from "@/components/text-reveal"
import { MagneticButton } from "@/components/magnetic-button"

const socials = [
  { name: "GitHub", href: "https://github.com/sidsigma3" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sidhantpradhan" },
  { name: "Twitter", href: "#" },
  { name: "Dribbble", href: "#" },
]

export function ContactSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])

  return (
    <section ref={ref} className="py-32 relative overflow-hidden" id="contact">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div 
        className="max-w-5xl mx-auto px-6 text-center relative z-10"
        style={{ y, opacity }}
      >
        <motion.span
          className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {"Let's"} Connect
        </motion.span>

        <h2 className="text-5xl md:text-7xl lg:text-8xl font-mono font-bold mb-8">
          <CharReveal>{"GOT A PROJECT?"}</CharReveal>
        </h2>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12">
          <TextReveal delay={0.3}>
            {"I'm"} always excited to collaborate on interesting projects. {"Let's"} create something amazing together.
          </TextReveal>
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <MagneticButton className="text-lg px-12 py-6">
            Start a Conversation
          </MagneticButton>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-8 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          viewport={{ once: true }}
        >
          {socials.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.href}
              className="text-muted-foreground hover:text-primary transition-colors font-mono text-sm tracking-wider uppercase"
              whileHover={{ y: -3 }}
              data-cursor-hover
            >
              {social.name}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
