'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Star, TrendingUp, Quote } from 'lucide-react'

const successData = [
  {
    metric: 'AIR 8',
    label: 'CS Professional Topper',
    icon: Award,
    quote:
      'Mission CS test series was the backbone of my preparation. The detailed evaluations helped me identify my weak areas and improve systematically.',
    name: 'Priya Sharma',
    exam: 'CS Professional Dec 2024',
  },
  {
    metric: 'AIR 9',
    label: 'CS Executive Topper',
    icon: TrendingUp,
    quote:
      'The mock tests matched the actual exam pattern perfectly. I credit my rank to the rigorous practice and expert mentorship from Mission CS.',
    name: 'Rahul Mehta',
    exam: 'CS Executive June 2024',
  },
  {
    metric: '4.9',
    label: 'Student Rating',
    icon: Star,
    quote:
      'Rated by over 5,000 students across India. Our commitment to quality and student success reflects in every feedback we receive.',
    name: '20,000+ Students',
    exam: 'Verified Reviews',
  },
]

export default function SuccessStoriesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-emerald-600 to-primary py-16 sm:py-20">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white/5" />
        <div className="absolute left-1/2 top-1/3 h-48 w-48 rounded-full bg-white/5" />
      </div>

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
              <motion.div
                key={item.metric}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/15"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {item.label}
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-4xl font-extrabold text-primary-foreground sm:text-5xl">
                    {item.metric}
                  </span>
                </div>

                <div className="relative mb-4 rounded-lg bg-white/5 p-4">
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
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
