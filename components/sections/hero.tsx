"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { CharReveal, TextReveal } from "@/components/text-reveal"
import { MagneticButton } from "@/components/magnetic-button"
import Spline from '@splinetool/react-spline'

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(115,200,175,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(115,200,175,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div 
        className="relative z-10 px-6 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center"
        style={{ y, opacity, scale }}
      >
        <div className="w-full md:w-1/2 text-center md:text-left pt-8 md:pt-0 relative z-10 flex flex-col items-center md:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for new projects
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-mono font-bold tracking-tight mb-8">
          <CharReveal delay={0.3}>Sidhanta</CharReveal>
          <br />
          <span className="text-primary">
            <CharReveal delay={0.5}>Pradhan</CharReveal>
          </span>
        </h1>

        <div className="max-w-xl mb-12">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            <TextReveal delay={0.8}>
              I craft immersive digital experiences that blur the line between design and technology. Specializing in interactive web applications and creative coding.
            </TextReveal>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center md:items-start gap-4"
        >
          <MagneticButton>View Projects</MagneticButton>
          <MagneticButton className="bg-transparent border border-border text-foreground hover:text-primary-foreground">
            Get in Touch
          </MagneticButton>
        </motion.div>
        </div>

        {/* Right side robot container */}
        <div className="w-full md:w-1/2 h-[400px] sm:h-[450px] md:h-[600px] relative z-20 pointer-events-auto mb-0 md:mb-0 overflow-hidden">
          {/* Clip Spline's built-with watermark (sits at very bottom of canvas) */}
          <div className="absolute inset-0 bottom-[-40px] scale-[1.25] md:scale-[1.3] translate-x-0 md:translate-x-12 translate-y-0 md:translate-y-4">
            <Spline scene="https://prod.spline.design/a6xJSnLSIhGripao/scene.splinecode" />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center p-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div className="w-1 h-2 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
