'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, FileText, Clock, Trophy } from 'lucide-react'
import { STATS } from '@/lib/constants'

const statIcons: Record<string, React.ElementType> = {
  Students: Users,
  'Mock Tests': FileText,
  Evaluation: Clock,
  'AIR Rankers': Trophy,
}

function AnimatedCounter({
  target,
  suffix,
  inView,
}: {
  target: number
  suffix: string
  inView: boolean
}) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        setDone(true)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target])

  const formatted =
    target >= 1000
      ? count.toLocaleString('en-IN')
      : count.toString()

  return (
    <span className={done ? 'animate-pulse-glow' : ''}>
      {formatted}
      {suffix}
    </span>
  )
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="border-y border-border bg-primary py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {STATS.map((stat, i) => {
            const Icon = statIcons[stat.label] || FileText
            return (
              <div key={stat.label} className="relative flex items-center justify-center">
                {/* Vertical separator on mobile (between cols), horizontal on desktop (between rows) */}
                {i > 0 && i < 2 && (
                  <div className="absolute -left-2 top-1/4 hidden h-1/2 w-px bg-primary-foreground/20 md:block" />
                )}
                {i > 0 && i < 3 && (
                  <div className="absolute -top-4 left-1/4 block h-px w-1/2 bg-primary-foreground/20 md:hidden" />
                )}
                {i === 2 && (
                  <div className="absolute -left-2 top-1/4 block h-1/2 w-px bg-primary-foreground/20 md:hidden" />
                )}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass flex flex-col items-center rounded-xl px-4 py-3 text-center"
                >
                  <Icon className="mb-1 h-4 w-4 text-primary-foreground/60" />
                  <p className="text-2xl font-extrabold text-primary-foreground sm:text-3xl">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      inView={inView}
                    />
                  </p>
                  <p className="mt-1 text-xs font-medium text-primary-foreground/80 sm:text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
