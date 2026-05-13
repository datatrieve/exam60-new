'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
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

  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            Your journey from registration to exam success in 4 simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="absolute left-0 right-0 top-12 hidden h-0.5 md:block">
            <div className="mx-auto h-full w-3/4 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />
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
                className="text-primary/30"
              />
            </svg>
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
                  {/* Numbered circle */}
                  <div className="relative z-10 mb-6">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary/20 bg-card shadow-lg transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-xl">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-7 w-7" />
                      </div>
                    </div>
                    <div className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold shadow-md">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
