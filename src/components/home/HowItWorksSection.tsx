'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { UserPlus, PenTool, ClipboardCheck, Trophy } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    title: 'Register & Choose Plan',
    description:
      'Sign up and select the perfect plan for CSEET, CS Executive, or CS Professional that matches your preparation goals.',
  },
  {
    icon: PenTool,
    title: 'Practice with Mock Tests',
    description:
      'Take chapter-wise and full-length mock tests that mirror the actual exam pattern and difficulty level.',
  },
  {
    icon: ClipboardCheck,
    title: 'Get Expert Evaluation',
    description:
      'Receive detailed evaluations with feedback within 24-48 hours, along with suggested model answers.',
  },
  {
    icon: Trophy,
    title: 'Ace Your Exam',
    description:
      'Walk into your exam with confidence, backed by thorough preparation and expert guidance from AIR rankers.',
  },
]

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Parallax effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section className="gradient-mesh section-dark-enhanced relative bg-muted/30 py-16 sm:py-20">
      {/* Parallax-shifted dot pattern */}
      <motion.div
        style={{ y: parallaxY }}
        className="dotted-pattern pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-shadow-primary">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            Your journey from registration to exam success in 4 simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting dashed line - desktop only */}
          <div className="absolute left-0 right-0 top-12 hidden h-0.5 md:block">
            {/* Gradient base line */}
            <div className="mx-auto h-full w-3/4 bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
            {/* Animated dashed line overlay */}
            <svg
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <line
                x1="12.5%"
                y1="0"
                x2="87.5%"
                y2="0"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="8 6"
                className="animate-dash text-primary/30"
              />
            </svg>
            {/* Animated progress dot traveling along the line */}
            {isInView && (
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-primary shadow-md shadow-primary/30"
                initial={{ left: '12.5%' }}
                animate={{ left: '87.5%' }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
              />
            )}
          </div>

          <div className="grid gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="group relative flex flex-col items-center text-center"
                >
                  {/* Numbered circle with pulsing glow */}
                  <div className="relative z-10 mb-6">
                    {/* Outer pulsing glow ring */}
                    <motion.div
                      className={`absolute inset-0 rounded-full transition-opacity duration-500 ${
                        isInView ? 'animate-step-glow opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        width: 96,
                        height: 96,
                        top: 0,
                        left: 0,
                        animationDelay: `${index * 0.6}s`,
                      }}
                    />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary/20 bg-card shadow-lg transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-xl hover-scale-float">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-md shadow-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30">
                        {/* Micro-animation on icon */}
                        <motion.div
                          animate={
                            isInView
                              ? {
                                  y: [0, -3, 0],
                                  rotate: [0, 3, -3, 0],
                                }
                              : {}
                          }
                          transition={
                            isInView
                              ? {
                                  duration: 2.5,
                                  repeat: Infinity,
                                  delay: index * 0.5,
                                  ease: 'easeInOut',
                                }
                              : {}
                          }
                        >
                          <Icon className="h-7 w-7" />
                        </motion.div>
                      </div>
                    </div>
                    {/* Step number badge with flip effect */}
                    <motion.div
                      initial={{ rotateX: -90, opacity: 0 }}
                      animate={isInView ? { rotateX: 0, opacity: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.15, type: 'spring', stiffness: 200 }}
                      className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold shadow-md perspective-[500px]"
                    >
                      {index + 1}
                    </motion.div>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {step.title}
                  </h3>
                  <p className="max-w-xs text-sm leading-relaxed text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5">
                    {step.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Mobile vertical connecting line */}
          <div className="relative mt-8 flex flex-col items-center gap-0 md:hidden">
            <div className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
            {/* Mobile progress dot */}
            {isInView && (
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-primary shadow-md shadow-primary/30"
                initial={{ top: '0%' }}
                animate={{ top: '100%' }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
