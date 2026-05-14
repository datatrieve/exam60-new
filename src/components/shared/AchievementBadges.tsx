'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  Trophy,
  Star,
  Flame,
  BookOpen,
  Target,
  Brain,
  Clock,
  Users,
  Medal,
  Zap,
  Lock,
  CheckCircle2,
  Sparkles,
  Award,
} from 'lucide-react'
import { toast } from 'sonner'

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  gradient: string
  category: string
  requirement: string
  maxValue: number
  currentValue: number
}

const STORAGE_KEY = 'missioncs-achievements'

const ACHIEVEMENTS_DEF: Achievement[] = [
  {
    id: 'first-quiz',
    title: 'First Quiz',
    description: 'Complete your first quiz attempt',
    icon: <Target className="h-6 w-6" />,
    gradient: 'from-emerald-400 to-emerald-600',
    category: 'Quiz',
    requirement: 'Complete 1 quiz',
    maxValue: 1,
    currentValue: 0,
  },
  {
    id: 'perfect-score',
    title: 'Perfect Score',
    description: 'Score 100% on any quiz',
    icon: <Star className="h-6 w-6" />,
    gradient: 'from-amber-400 to-amber-600',
    category: 'Quiz',
    requirement: 'Score 100% on 1 quiz',
    maxValue: 1,
    currentValue: 0,
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Complete 10 quiz attempts',
    icon: <Brain className="h-6 w-6" />,
    gradient: 'from-purple-400 to-purple-600',
    category: 'Quiz',
    requirement: 'Complete 10 quizzes',
    maxValue: 10,
    currentValue: 0,
  },
  {
    id: '7-day-streak',
    title: 'Week Warrior',
    description: 'Maintain a 7-day study streak',
    icon: <Flame className="h-6 w-6" />,
    gradient: 'from-orange-400 to-red-500',
    category: 'Consistency',
    requirement: '7 consecutive study days',
    maxValue: 7,
    currentValue: 0,
  },
  {
    id: '30-day-streak',
    title: 'Monthly Champion',
    description: 'Maintain a 30-day study streak',
    icon: <Medal className="h-6 w-6" />,
    gradient: 'from-amber-500 to-orange-500',
    category: 'Consistency',
    requirement: '30 consecutive study days',
    maxValue: 30,
    currentValue: 0,
  },
  {
    id: 'bookworm',
    title: 'Bookworm',
    description: 'Read 5 blog articles completely',
    icon: <BookOpen className="h-6 w-6" />,
    gradient: 'from-blue-400 to-blue-600',
    category: 'Reading',
    requirement: 'Read 5 articles',
    maxValue: 5,
    currentValue: 0,
  },
  {
    id: 'early-bird',
    title: 'Early Bird',
    description: 'Study before 7 AM, 5 days in a row',
    icon: <Clock className="h-6 w-6" />,
    gradient: 'from-rose-400 to-rose-600',
    category: 'Consistency',
    requirement: '5 early morning study sessions',
    maxValue: 5,
    currentValue: 0,
  },
  {
    id: 'social-butterfly',
    title: 'Social Butterfly',
    description: 'Make 3 referrals',
    icon: <Users className="h-6 w-6" />,
    gradient: 'from-teal-400 to-teal-600',
    category: 'Social',
    requirement: '3 referrals made',
    maxValue: 3,
    currentValue: 0,
  },
  {
    id: 'speed-demon',
    title: 'Speed Demon',
    description: 'Complete a quiz in under 2 minutes',
    icon: <Zap className="h-6 w-6" />,
    gradient: 'from-yellow-400 to-amber-500',
    category: 'Quiz',
    requirement: '1 quiz under 2 min',
    maxValue: 1,
    currentValue: 0,
  },
  {
    id: 'syllabus-complete',
    title: 'Syllabus Master',
    description: 'Complete 50% of the syllabus tracker',
    icon: <CheckCircle2 className="h-6 w-6" />,
    gradient: 'from-emerald-500 to-teal-500',
    category: 'Progress',
    requirement: '50% syllabus completed',
    maxValue: 50,
    currentValue: 0,
  },
  {
    id: 'full-prep',
    title: 'Fully Prepared',
    description: 'Complete the entire exam day checklist',
    icon: <Award className="h-6 w-6" />,
    gradient: 'from-violet-500 to-purple-600',
    category: 'Preparation',
    requirement: '100% checklist completed',
    maxValue: 100,
    currentValue: 0,
  },
  {
    id: 'calculator-user',
    title: 'Analyst',
    description: 'Use the Performance Calculator 3 times',
    icon: <Trophy className="h-6 w-6" />,
    gradient: 'from-indigo-400 to-indigo-600',
    category: 'Engagement',
    requirement: 'Use calculator 3 times',
    maxValue: 3,
    currentValue: 0,
  },
]

function loadAchievements(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

function saveAchievements(data: Record<string, number>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}

function getAchievementsWithProgress(): Achievement[] {
  const saved = typeof window !== 'undefined' ? loadAchievements() : {}
  return ACHIEVEMENTS_DEF.map((a) => ({
    ...a,
    currentValue: saved[a.id] || 0,
  }))
}

export default function AchievementBadges() {
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS_DEF)

  useEffect(() => {
    // Load from localStorage after hydration to avoid mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate mount-only localStorage hydration
    setAchievements(getAchievementsWithProgress())
  }, [])
  const [selectedBadge, setSelectedBadge] = useState<Achievement | null>(null)
  const [filterCategory, setFilterCategory] = useState<string | null>(null)

  const unlockedCount = achievements.filter((a) => a.currentValue >= a.maxValue).length
  const totalCount = achievements.length
  const unlockPercent = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0

  const categories = useMemo(() => {
    const cats = Array.from(new Set(achievements.map((a) => a.category)))
    return cats
  }, [achievements])

  const displayedAchievements = filterCategory
    ? achievements.filter((a) => a.category === filterCategory)
    : achievements

  const simulateUnlock = useCallback((id: string) => {
    setAchievements((prev) => {
      const saved = loadAchievements()
      const target = prev.find((a) => a.id === id)
      if (!target) return prev

      const newValue = Math.min(target.maxValue, (saved[id] || 0) + 1)
      saved[id] = newValue
      saveAchievements(saved)

      if (newValue >= target.maxValue) {
        toast.success(`🏆 Achievement Unlocked: ${target.title}!`, {
          description: target.description,
          duration: 5000,
        })
      }

      return prev.map((a) =>
        a.id === id ? { ...a, currentValue: newValue } : a
      )
    })
  }, [])

  const resetAll = useCallback(() => {
    saveAchievements({})
    setAchievements(ACHIEVEMENTS_DEF.map((a) => ({ ...a, currentValue: 0 })))
    toast.success('Achievements reset!')
  }, [])

  // Listen for custom events from other components
  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent
      if (ce.detail?.achievementId) {
        const saved = loadAchievements()
        const id = ce.detail.achievementId as string
        const increment = ce.detail.increment as number || 1
        saved[id] = Math.min(
          ACHIEVEMENTS_DEF.find((a) => a.id === id)?.maxValue || 999,
          (saved[id] || 0) + increment
        )
        saveAchievements(saved)

        if (saved[id] >= (ACHIEVEMENTS_DEF.find((a) => a.id === id)?.maxValue || 999)) {
          const ach = ACHIEVEMENTS_DEF.find((a) => a.id === id)
          if (ach) {
            toast.success(`🏆 Achievement Unlocked: ${ach.title}!`, {
              description: ach.description,
              duration: 5000,
            })
          }
        }

        setAchievements(getAchievementsWithProgress())
      }
    }
    window.addEventListener('achievement-progress', handler)
    return () => window.removeEventListener('achievement-progress', handler)
  }, [])

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10"
          >
            <Trophy className="h-7 w-7 text-amber-500" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Achievement Badges
          </h2>
          <p className="mt-2 text-muted-foreground">
            Unlock badges as you progress through your CS exam journey!
          </p>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8"
        >
          <Card className="border-amber-200 bg-gradient-to-br from-amber-50/80 via-card to-amber-50/30 dark:border-amber-900/50 dark:from-amber-950/20">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <svg className="h-16 w-16 -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/30" />
                      <motion.circle
                        cx="60" cy="60" r="48" fill="none"
                        stroke="url(#achGrad)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={301.59}
                        initial={{ strokeDashoffset: 301.59 }}
                        animate={{ strokeDashoffset: 301.59 - (301.59 * unlockPercent) / 100 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                      <defs>
                        <linearGradient id="achGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-extrabold text-foreground">{unlockedCount}</span>
                      <span className="text-[9px] text-muted-foreground">/ {totalCount}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">Badges Unlocked</p>
                    <p className="text-sm text-muted-foreground">{unlockPercent}% complete</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="text-xs">
                    <Sparkles className="mr-1 h-3 w-3" />
                    {totalCount - unlockedCount} remaining
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilterCategory(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              filterCategory === null ? 'bg-amber-500 text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            All ({totalCount})
          </button>
          {categories.map((cat) => {
            const catCount = achievements.filter((a) => a.category === cat).length
            const catUnlocked = achievements.filter((a) => a.category === cat && a.currentValue >= a.maxValue).length
            return (
              <button
                key={cat}
                onClick={() => setFilterCategory(filterCategory === cat ? null : cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  filterCategory === cat ? 'bg-amber-500 text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {cat} ({catUnlocked}/{catCount})
              </button>
            )
          })}
        </div>

        {/* Badge Grid */}
        <TooltipProvider delayDuration={200}>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            <AnimatePresence>
              {displayedAchievements.map((achievement, idx) => {
                const isUnlocked = achievement.currentValue >= achievement.maxValue
                const progress = Math.min(100, (achievement.currentValue / achievement.maxValue) * 100)

                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => setSelectedBadge(achievement)}
                    className="cursor-pointer"
                  >
                    <Card className={`group overflow-hidden transition-all hover:shadow-md hover:-translate-y-0.5 ${
                      isUnlocked ? 'border-amber-200 dark:border-amber-900' : 'border-border opacity-80'
                    }`}>
                      <CardContent className="flex flex-col items-center p-4 text-center">
                        {/* Badge Icon */}
                        <div className={`relative mb-3 flex h-16 w-16 items-center justify-center rounded-2xl ${
                          isUnlocked
                            ? `bg-gradient-to-br ${achievement.gradient} shadow-lg`
                            : 'bg-muted'
                        }`}>
                          {isUnlocked ? (
                            <span className="text-white">{achievement.icon}</span>
                          ) : (
                            <span className="text-muted-foreground/50">{achievement.icon}</span>
                          )}
                          {!isUnlocked && (
                            <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-background shadow-sm">
                              <Lock className="h-3 w-3 text-muted-foreground" />
                            </div>
                          )}
                          {isUnlocked && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 shadow-sm"
                            >
                              <CheckCircle2 className="h-3 w-3 text-white" />
                            </motion.div>
                          )}
                        </div>

                        {/* Info */}
                        <h4 className="text-xs font-semibold text-foreground line-clamp-1">
                          {achievement.title}
                        </h4>
                        <p className="mt-1 text-[10px] text-muted-foreground line-clamp-2">
                          {achievement.description}
                        </p>

                        {/* Progress bar for locked */}
                        {!isUnlocked && achievement.currentValue > 0 && (
                          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              className="h-full rounded-full bg-amber-400"
                            />
                          </div>
                        )}

                        {isUnlocked && (
                          <Badge variant="secondary" className="mt-2 bg-amber-100 text-amber-700 text-[9px] dark:bg-amber-950/40 dark:text-amber-400">
                            Unlocked
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </TooltipProvider>

        {/* Detail Dialog */}
        <Dialog open={!!selectedBadge} onOpenChange={(open) => { if (!open) setSelectedBadge(null) }}>
          <DialogContent className="sm:max-w-md">
            {selectedBadge && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                      selectedBadge.currentValue >= selectedBadge.maxValue
                        ? `bg-gradient-to-br ${selectedBadge.gradient} shadow-lg`
                        : 'bg-muted'
                    }`}>
                      {selectedBadge.currentValue >= selectedBadge.maxValue ? (
                        <span className="text-white">{selectedBadge.icon}</span>
                      ) : (
                        <span className="text-muted-foreground/50">{selectedBadge.icon}</span>
                      )}
                    </div>
                    <div>
                      <DialogTitle>{selectedBadge.title}</DialogTitle>
                      <DialogDescription>{selectedBadge.description}</DialogDescription>
                    </div>
                  </div>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-muted/50 p-3 text-center">
                      <p className="text-xs text-muted-foreground">Category</p>
                      <p className="text-sm font-semibold text-foreground">{selectedBadge.category}</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3 text-center">
                      <p className="text-xs text-muted-foreground">Status</p>
                      <p className={`text-sm font-semibold ${selectedBadge.currentValue >= selectedBadge.maxValue ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'}`}>
                        {selectedBadge.currentValue >= selectedBadge.maxValue ? 'Unlocked ✓' : 'Locked'}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xs text-muted-foreground">Requirement</p>
                    <p className="text-sm font-medium text-foreground">{selectedBadge.requirement}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {selectedBadge.currentValue}/{selectedBadge.maxValue}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {Math.round((selectedBadge.currentValue / selectedBadge.maxValue) * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${Math.min(100, (selectedBadge.currentValue / selectedBadge.maxValue) * 100)}%`,
                        }}
                        className={`h-full rounded-full ${
                          selectedBadge.currentValue >= selectedBadge.maxValue
                            ? 'bg-emerald-500'
                            : 'bg-amber-400'
                        }`}
                      />
                    </div>
                  </div>

                  {selectedBadge.currentValue < selectedBadge.maxValue && (
                    <Button
                      onClick={() => simulateUnlock(selectedBadge.id)}
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                    >
                      <Sparkles className="h-4 w-4" />
                      Simulate Progress (Demo)
                    </Button>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Reset */}
        <div className="mt-6 flex justify-center">
          <Button variant="ghost" size="sm" onClick={resetAll} className="text-xs text-muted-foreground">
            Reset All Achievements
          </Button>
        </div>
      </div>
    </section>
  )
}
