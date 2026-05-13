'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { BarChart3, BookOpen, Clock, Flame, X } from 'lucide-react'

interface StudyStatsData {
  totalSessions: number
  totalMinutes: number
  currentStreak: number
}

const STORAGE_KEY = 'missioncs-study-stats'

function getStats(): StudyStatsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore
  }
  return { totalSessions: 0, totalMinutes: 0, currentStreak: 0 }
}

function saveStats(stats: StudyStatsData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
}

function calcStreak(): number {
  try {
    const raw = localStorage.getItem('missioncs-study-dates')
    if (!raw) return 0
    const dates: string[] = JSON.parse(raw)
    if (dates.length === 0) return 0

    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

    const latest = dates[dates.length - 1]
    if (latest !== today && latest !== yesterday) return 0

    let streak = 0
    for (let i = dates.length - 1; i >= 0; i--) {
      const expected = new Date(Date.now() - (dates.length - 1 - i) * 86400000)
        .toISOString()
        .split('T')[0]
      if (dates[i] === expected) {
        streak++
      } else {
        break
      }
    }
    return streak
  } catch {
    return 0
  }
}

export default function StudyStats() {
  const [isOpen, setIsOpen] = useState(false)
  const [stats, setStats] = useState<StudyStatsData>(getStats)

  const refreshStats = useCallback(() => {
    const s = getStats()
    s.currentStreak = calcStreak()
    setStats(s)
  }, [])

  // Listen for timer completion events
  useEffect(() => {
    const handler = () => refreshStats()
    window.addEventListener('study-timer-complete', handler)
    window.addEventListener('storage', handler)
    // Use setTimeout(0) to avoid calling setState synchronously within effect
    const loadTimer = setTimeout(refreshStats, 0)
    return () => {
      window.removeEventListener('study-timer-complete', handler)
      window.removeEventListener('storage', handler)
      clearTimeout(loadTimer)
    }
  }, [refreshStats])

  const statCards = [
    {
      icon: BookOpen,
      label: 'Sessions',
      value: stats.totalSessions,
      gradient: 'from-emerald-500 to-emerald-600',
      bgGlow: 'shadow-emerald-500/20',
    },
    {
      icon: Clock,
      label: 'Study Time',
      value: stats.totalMinutes < 60
        ? `${stats.totalMinutes}m`
        : `${Math.floor(stats.totalMinutes / 60)}h ${stats.totalMinutes % 60}m`,
      gradient: 'from-amber-500 to-amber-600',
      bgGlow: 'shadow-amber-500/20',
    },
    {
      icon: Flame,
      label: 'Streak',
      value: `${stats.currentStreak}d`,
      gradient: 'from-rose-500 to-orange-500',
      bgGlow: 'shadow-rose-500/20',
    },
  ]

  return (
    <div className="fixed bottom-40 right-4 z-40 sm:bottom-48">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0, scale: 0.9 }}
            animate={{ width: 220, opacity: 1, scale: 1 }}
            exit={{ width: 0, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="mb-2 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Study Stats
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Close stats"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="p-3 space-y-2">
                {statCards.map((card, i) => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                    className={`flex items-center gap-3 rounded-xl bg-gradient-to-r ${card.gradient} p-3 text-white shadow-md ${card.bgGlow}`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
                      <card.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xl font-extrabold tabular-nums leading-none">
                        {card.value}
                      </p>
                      <p className="text-[10px] font-medium text-white/80 uppercase tracking-wider">
                        {card.label}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        <Button
          variant="outline"
          size="icon"
          className={`focus-ring rounded-full shadow-lg transition-all ${
            isOpen
              ? 'bg-primary text-primary-foreground shadow-primary/25'
              : 'bg-card border-border shadow-primary/10 hover:bg-primary/10 hover:border-primary/30'
          }`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle study stats"
        >
          <BarChart3 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
