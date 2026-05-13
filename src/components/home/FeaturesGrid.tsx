'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  BookOpen,
  FileCheck,
  Zap,
  Users,
  FileText,
  Calendar,
  ArrowRight,
} from 'lucide-react'
import { FEATURES } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  FileCheck,
  Zap,
  Users,
  FileText,
  Calendar,
}

const featureLinks: Record<string, 'cseet' | 'cs-executive' | 'cs-professional'> = {
  'Chapter-wise Tests': 'cseet',
  'Detailed Evaluation': 'cs-executive',
  'Fastest Evaluation (24-48 Hours)': 'cs-professional',
  'Live Mentorship': 'cs-executive',
  'Suggested Answers': 'cs-professional',
  'Test Schedule': 'cseet',
}

export default function FeaturesGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { navigate } = useAppStore()

  return (
    <section className="relative py-16 sm:py-20">
      {/* Connecting dot pattern background */}
      <div className="dotted-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl gradient-text text-shadow-primary">
            Why Choose Mission CS?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Everything you need to ace your Company Secretary exams in one
            platform.
          </p>
        </div>

        {/* Decorative connecting dotted lines (desktop only) */}
        <div className="relative mt-12 hidden lg:block">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <line
              x1="calc(33.33% + 16px)"
              y1="50%"
              x2="calc(66.66% - 16px)"
              y2="50%"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="text-primary/15"
            />
          </svg>
        </div>

        <div
          ref={ref}
          className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon] || BookOpen
            const linkPage = featureLinks[feature.title]
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.45, delay: i * 0.1, ease: 'easeOut' }}
                className="number-badge feature-card-glow group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30"
                data-number={`0${i + 1}`}
              >
                {/* Gradient border glow on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{
                  background: 'linear-gradient(135deg, oklch(0.596 0.145 163.225 / 0.08), transparent, oklch(0.82 0.18 84 / 0.05))',
                  pointerEvents: 'none',
                }} />

                {/* Bottom border accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Animated icon background with glow */}
                  <motion.div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25"
                    animate={
                      inView
                        ? {
                            scale: [1, 1.08, 1],
                            boxShadow: [
                              '0 0 0px oklch(0.596 0.145 163.225 / 0)',
                              '0 0 12px oklch(0.596 0.145 163.225 / 0.15)',
                              '0 0 0px oklch(0.596 0.145 163.225 / 0)',
                            ],
                          }
                        : {}
                    }
                    transition={
                      inView
                        ? {
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.4,
                            ease: 'easeInOut',
                          }
                        : {}
                    }
                  >
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                  {linkPage && (
                    <motion.button
                      onClick={() => navigate(linkPage)}
                      className="micro-interaction mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary opacity-0 transition-all duration-300 group-hover:opacity-100"
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      Learn More
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </motion.button>
                  )}
                </div>

                {/* Decorative connecting dot pattern (between cards, desktop) */}
                {i < FEATURES.length - 1 && (
                  <div className="pointer-events-none absolute -right-3 top-1/2 z-20 hidden h-6 w-6 -translate-y-1/2 lg:flex lg:items-center lg:justify-center">
                    <div className="glow-dot" style={{ width: 6, height: 6 }} />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
