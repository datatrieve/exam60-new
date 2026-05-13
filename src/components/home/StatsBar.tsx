'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, FileText, Clock, Trophy, Sparkles } from 'lucide-react'
import { STATS } from '@/lib/constants'

const statIcons: Record<string, React.ElementType> = {
  Students: Users,
  'Mock Tests': FileText,
  Evaluation: Clock,
  'AIR Rankers': Trophy,
}

// Confetti particle component
function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            background: i % 2 === 0 ? 'var(--primary)' : 'var(--accent)',
            left: '50%',
            top: '50%',
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 80,
            y: (Math.random() - 0.5) * 60,
            opacity: 0,
            scale: 0,
          }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

function AnimatedCounter({
  target,
  suffix,
  inView,
  onDone,
}: {
  target: number
  suffix: string
  inView: boolean
  onDone?: () => void
}) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const prevDone = useRef(false)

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

  // Call onDone when done changes to true
  useEffect(() => {
    if (done && !prevDone.current) {
      prevDone.current = true
      onDone?.()
    }
  }, [done, onDone])

  const formatted =
    target >= 1000
      ? count.toLocaleString('en-IN')
      : count.toString()

  // Show the target value immediately when not in view to avoid showing "0"
  const display = inView ? formatted : (target >= 1000 ? target.toLocaleString('en-IN') : target.toString())

  return (
    <span className={done ? 'animate-pulse-glow' : ''}>
      {display}
      {suffix}
    </span>
  )
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [doneStats, setDoneStats] = useState<Set<number>>(new Set())
  const [showConfetti, setShowConfetti] = useState<Set<number>>(new Set())

  const handleStatDone = (index: number) => {
    setDoneStats((prev) => new Set(prev).add(index))
    setShowConfetti((prev) => new Set(prev).add(index))
    // Remove confetti after animation
    setTimeout(() => {
      setShowConfetti((prev) => {
        const next = new Set(prev)
        next.delete(index)
        return next
      })
    }, 1000)
  }

  return (
    <section ref={ref} className="border-y border-border bg-primary py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {STATS.map((stat, i) => {
            const Icon = statIcons[stat.label] || FileText
            const isDone = doneStats.has(i)
            const hasConfetti = showConfetti.has(i)
            return (
              <div key={stat.label} className="relative flex items-center justify-center">
                {/* Vertical separator on mobile, horizontal on desktop */}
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
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
                  className={`glass relative flex flex-col items-center rounded-xl px-4 py-3 text-center transition-all duration-500 ${
                    isDone ? 'ring-2 ring-primary-foreground/30 shadow-lg shadow-primary-foreground/10' : ''
                  }`}
                >
                  {/* Confetti burst */}
                  <ConfettiBurst active={hasConfetti} />

                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.15 + 0.1 }}
                  >
                    <Icon className="mb-1 h-4 w-4 text-primary-foreground/60" />
                  </motion.div>
                  <p className="text-2xl font-extrabold text-primary-foreground sm:text-3xl">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      inView={inView}
                      onDone={() => handleStatDone(i)}
                    />
                  </p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.3, delay: i * 0.15 + 0.3 }}
                    className="mt-1 text-xs font-medium text-primary-foreground/80 sm:text-sm"
                  >
                    {stat.label}
                  </motion.p>

                  {/* Glow ring effect when done */}
                  {isDone && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-primary-foreground/20"
                    />
                  )}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
