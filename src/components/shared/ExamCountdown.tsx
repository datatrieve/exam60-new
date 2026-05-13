'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

// Target date: June 2025 CSEET exam session (next upcoming CS exam)
const TARGET_DATE = new Date('2025-06-08T10:00:00+05:30').getTime()

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcTimeLeft(): TimeLeft {
  const now = Date.now()
  const diff = Math.max(0, TARGET_DATE - now)

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function FlipNumber({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, '0')

  // Use key-based remount to trigger flip animation on value change
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ rotateX: -90, opacity: 0.5 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-card text-xl font-bold tabular-nums text-foreground shadow-sm sm:h-16 sm:w-16 sm:text-2xl"
      >
        {display}
      </motion.div>
      <span className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:text-xs">
        {label}
      </span>
    </div>
  )
}

export default function ExamCountdown() {
  // Initialize with calculated value directly (no effect needed for initial state)
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calcTimeLeft)

  useEffect(() => {
    let lastSecond = -1
    let rafId = 0

    const tick = () => {
      const now = calcTimeLeft()
      if (now.seconds !== lastSecond) {
        lastSecond = now.seconds
        // setState inside requestAnimationFrame callback (async) is allowed
        setTimeLeft(now)
      }
      rafId = requestAnimationFrame(tick)
    }

    // Start the rAF loop - no direct setState in effect body
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-border/60 bg-gradient-to-r from-primary/5 via-primary/[0.02] to-primary/5 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4"
    >
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Clock className="h-4 w-4 text-primary" />
        <span>Next CS Exam:</span>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <FlipNumber value={timeLeft.days} label="Days" />
        <span className="mb-5 text-lg font-bold text-primary">:</span>
        <FlipNumber value={timeLeft.hours} label="Hours" />
        <span className="mb-5 text-lg font-bold text-primary">:</span>
        <FlipNumber value={timeLeft.minutes} label="Min" />
        <span className="mb-5 text-lg font-bold text-primary">:</span>
        <FlipNumber value={timeLeft.seconds} label="Sec" />
      </div>
    </motion.div>
  )
}
