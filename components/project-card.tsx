"use client"

import React, { useRef, useState } from "react"
import Link from "next/link"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  title: string
  category: string
  image: string
  index: number
  link: string
}

export function ProjectCard({
  title,
  category,
  image,
  index,
  link,
}: ProjectCardProps) {

  const ref = useRef<HTMLDivElement | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / rect.width - 0.5
    const yPct = mouseY / rect.height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <motion.div
        ref={ref}
        className="relative group cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: index * 0.1,
          ease: [0.33, 1, 0.68, 1],
        }}
        viewport={{ once: true }}
      >
        {/* IMAGE */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className={cn(
              "object-cover transition-transform duration-700",
              isHovered && "scale-110"
            )}
          />

          {/* HOVER OVERLAY */}
          <motion.div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Live Demo →
            </span>
          </motion.div>
        </div>

        {/* TEXT */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-mono font-semibold text-foreground">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              {category}
            </p>
          </div>

          {/* ROTATING ICON */}
          <motion.div
            className="w-12 h-12 rounded-full border border-border flex items-center justify-center"
            animate={{ rotate: isHovered ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  )
}
