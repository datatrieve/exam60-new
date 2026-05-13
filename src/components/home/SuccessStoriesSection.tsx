'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Star, TrendingUp, Quote, Sparkles } from 'lucide-react'

const successData = [
  {
    metric: 'AIR 8',
    numericValue: 8,
    label: 'CS Professional Topper',
    icon: Award,
    quote:
      'Mission CS test series was the backbone of my preparation. The detailed evaluations helped me identify my weak areas and improve systematically.',
    name: 'Priya Sharma',
    exam: 'CS Professional Dec 2024',
  },
  {
    metric: 'AIR 9',
    numericValue: 9,
    label: 'CS Executive Topper',
    icon: TrendingUp,
    quote:
      'The mock tests matched the actual exam pattern perfectly. I credit my rank to the rigorous practice and expert mentorship from Mission CS.',
    name: 'Rahul Mehta',
    exam: 'CS Executive June 2024',
  },
  {
    metric: '4.9',
    numericValue: 4.9,
    label: 'Student Rating',
    icon: Star,
    quote:
      'Rated by over 5,000 students across India. Our commitment to quality and student success reflects in every feedback we receive.',
    name: '20,000+ Students',
    exam: 'Verified Reviews',
  },
]

// Animated number counter
function AnimatedNumber({ value, isInView }: { value: number; isInView: boolean }) {
  const [count, setCount] = useState(value) // Initialize with target value to avoid showing 0

  useEffect(() => {
    if (!isInView) return

    const duration = 1500
    const steps = 40
    const stepTime = duration / steps
    let current = 0

    const timer = setInterval(() => {
      current += 1
      const progress = current / steps
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const target = Number.isInteger(value) ? Math.round(eased * value) : parseFloat((eased * value).toFixed(1))

      setCount(target)

      if (current >= steps) {
        clearInterval(timer)
        setCount(value)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [isInView, value])

  const display = Number.isInteger(value) ? count : count.toFixed(1)

  return (
    <span className="text-4xl font-extrabold text-primary-foreground sm:text-5xl tabular-nums">
      {display}
    </span>
  )
}

// Sparkle particle component
function SparkleParticle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0, rotate: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Sparkles className="text-primary-foreground/20" style={{ width: size, height: size }} />
    </motion.div>
  )
}

// 3D tilt card wrapper
function TiltCard({ children, index }: { children: React.ReactNode; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -5
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 5
    setTilt({ x: rotateX, y: rotateY })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[1000px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={undefined}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
          transformStyle: 'preserve-3d',
        }}
        className="group rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/15"
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function SuccessStoriesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Sparkle positions
  const sparkles = [
    { delay: 0, x: '10%', y: '15%', size: 16 },
    { delay: 0.5, x: '85%', y: '25%', size: 12 },
    { delay: 1, x: '20%', y: '70%', size: 14 },
    { delay: 1.5, x: '75%', y: '65%', size: 10 },
    { delay: 2, x: '50%', y: '10%', size: 18 },
    { delay: 0.8, x: '30%', y: '45%', size: 12 },
    { delay: 1.2, x: '65%', y: '80%', size: 14 },
    { delay: 0.3, x: '90%', y: '50%', size: 10 },
    { delay: 1.8, x: '5%', y: '90%', size: 16 },
    { delay: 0.6, x: '45%', y: '35%', size: 12 },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-emerald-600 to-primary py-16 sm:py-20">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white/5" />
        <div className="absolute left-1/2 top-1/3 h-48 w-48 rounded-full bg-white/5" />
      </div>

      {/* Sparkle particles */}
      {sparkles.map((s, i) => (
        <SparkleParticle key={i} delay={s.delay} x={s.x} y={s.y} size={s.size} />
      ))}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Proven Results, Real Success
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-primary-foreground/80">
            Our students consistently achieve top ranks in CS examinations
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {successData.map((item, index) => {
            const Icon = item.icon
            return (
              <TiltCard key={item.metric} index={index}>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/20">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-accent-foreground shadow-sm">
                    {item.label}
                  </span>
                </div>

                <div className="mb-4">
                  {item.label === 'Student Rating' && (
                    <span className="text-lg font-semibold text-primary-foreground/60 mr-1">
                      ★
                    </span>
                  )}
                  {item.label !== 'Student Rating' && (
                    <span className="text-lg font-semibold text-primary-foreground/60 mr-1">
                      #
                    </span>
                  )}
                  <AnimatedNumber value={item.numericValue} isInView={isInView} />
                </div>

                <div className="relative mb-4 rounded-lg bg-white/5 p-4 transition-colors duration-300 group-hover:bg-white/8">
                  <Quote className="mb-2 h-4 w-4 text-primary-foreground/40" />
                  <p className="text-sm leading-relaxed text-primary-foreground/80 italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <p className="text-sm font-semibold text-primary-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs text-primary-foreground/60">
                    {item.exam}
                  </p>
                </div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
