'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import {
  CalendarDays,
  Flame,
  Check,
  Target,
  Clock,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { toast } from 'sonner'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface DayData {
  targetHours: number
  completed: boolean
  actualHours: number
}

interface WeekData {
  weekStart: string // ISO date string
  days: DayData[]
}

function getWeekStart(date: Date): string {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1) // Monday
  d.setDate(diff)
  d.setHours(0, 0, 0, 0)
  return d.toISOString().split('T')[0]
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

function getCurrentWeekKey(): string {
  return getWeekStart(new Date())
}

function loadWeekData(weekKey: string): WeekData {
  try {
    const data = JSON.parse(localStorage.getItem('missioncs-study-planner') || '{}')
    if (data[weekKey]) return data[weekKey]
  } catch {
    // ignore
  }
  return {
    weekStart: weekKey,
    days: DAYS.map(() => ({ targetHours: 3, completed: false, actualHours: 0 })),
  }
}

function saveWeekData(data: WeekData) {
  try {
    const all = JSON.parse(localStorage.getItem('missioncs-study-planner') || '{}')
    all[data.weekStart] = data
    localStorage.setItem('missioncs-study-planner', JSON.stringify(all))
  } catch {
    // ignore
  }
}

function calcStreak(): number {
  try {
    const all = JSON.parse(localStorage.getItem('missioncs-study-planner') || '{}')
    const today = new Date()
    let streak = 0

    // Check if today is completed; if not, start from yesterday
    const todayKey = getCurrentWeekKey()
    const todayData = all[todayKey]
    const todayIdx = (today.getDay() + 6) % 7 // Monday=0
    const todayCompleted = todayData?.days?.[todayIdx]?.completed || todayData?.days?.[todayIdx]?.actualHours > 0

    if (!todayCompleted) {
      today.setDate(today.getDate() - 1)
    }

    for (let i = 0; i < 365; i++) {
      const key = getWeekStart(today)
      const week = all[key]
      const idx = (today.getDay() + 6) % 7
      const dayData = week?.days?.[idx]
      const dayCompleted = dayData?.completed || (dayData?.actualHours && dayData.actualHours > 0)

      if (dayCompleted) {
        streak++
        today.setDate(today.getDate() - 1)
      } else {
        break
      }
    }

    return streak
  } catch {
    return 0
  }
}

export default function StudyPlanner() {
  const [weekKey, setWeekKey] = useState(getCurrentWeekKey)
  const [weekData, setWeekData] = useState<WeekData>(loadWeekData(getCurrentWeekKey))
  const [streak, setStreak] = useState(() => calcStreak())
  const [expandedDay, setExpandedDay] = useState<number | null>(null)

  const navigateWeek = useCallback((direction: number) => {
    const d = new Date(weekKey + 'T00:00:00')
    d.setDate(d.getDate() + direction * 7)
    const newKey = getWeekStart(d)
    setWeekKey(newKey)
    setWeekData(loadWeekData(newKey))
    setExpandedDay(null)
  }, [weekKey])

  const goToday = useCallback(() => {
    const key = getCurrentWeekKey()
    setWeekKey(key)
    setWeekData(loadWeekData(key))
    setExpandedDay(null)
  }, [])

  const updateDay = useCallback(
    (dayIdx: number, updates: Partial<DayData>) => {
      setWeekData((prev) => {
        const updated = {
          ...prev,
          days: prev.days.map((d, i) => (i === dayIdx ? { ...d, ...updates } : d)),
        }
        saveWeekData(updated)
        return updated
      })
      setStreak(calcStreak())
    },
    []
  )

  const weekDates = useMemo(() => {
    const start = new Date(weekKey + 'T00:00:00')
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start)
      d.setDate(d.getDate() + i)
      return d.toISOString().split('T')[0]
    })
  }, [weekKey])

  const totalTargetHours = weekData.days.reduce((sum, d) => sum + d.targetHours, 0)
  const totalActualHours = weekData.days.reduce((sum, d) => sum + d.actualHours, 0)
  const completedDays = weekData.days.filter((d) => d.completed || d.actualHours > 0).length
  const isCurrentWeek = weekKey === getCurrentWeekKey()
  const todayIdx = isCurrentWeek ? (new Date().getDay() + 6) % 7 : -1

  const resetWeek = useCallback(() => {
    const empty: WeekData = {
      weekStart: weekKey,
      days: DAYS.map(() => ({ targetHours: 3, completed: false, actualHours: 0 })),
    }
    setWeekData(empty)
    saveWeekData(empty)
    setStreak(calcStreak())
    toast('Week reset!')
  }, [weekKey])

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-background px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <CalendarDays className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Weekly Study Planner</h3>
              <p className="text-xs text-muted-foreground">Plan and track your study hours</p>
            </div>
          </div>
          {streak > 0 && (
            <Badge variant="secondary" className="gap-1 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
              <Flame className="h-3 w-3" />
              {streak} day streak
            </Badge>
          )}
        </div>

        <CardContent className="p-6">
          {/* Week Navigation */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => navigateWeek(-1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="min-w-[160px] text-center text-sm font-semibold text-foreground">
                {formatDate(weekKey)} - {formatDate(weekDates[6])}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => navigateWeek(1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            {!isCurrentWeek && (
              <Button variant="ghost" size="sm" onClick={goToday} className="text-xs">
                Today
              </Button>
            )}
          </div>

          {/* Stats Row */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
              <Target className="mx-auto h-4 w-4 text-primary" />
              <p className="mt-1 text-lg font-bold text-foreground">{totalTargetHours}h</p>
              <p className="text-[10px] text-muted-foreground">Target</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
              <Clock className="mx-auto h-4 w-4 text-emerald-500" />
              <p className="mt-1 text-lg font-bold text-foreground">{totalActualHours}h</p>
              <p className="text-[10px] text-muted-foreground">Actual</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/50 p-3 text-center">
              <Check className="mx-auto h-4 w-4 text-amber-500" />
              <p className="mt-1 text-lg font-bold text-foreground">{completedDays}/7</p>
              <p className="text-[10px] text-muted-foreground">Days</p>
            </div>
          </div>

          {/* Week Progress */}
          <div className="mb-6">
            <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
              <span>Weekly Progress</span>
              <span className="font-semibold text-primary">
                {totalTargetHours > 0 ? Math.min(100, Math.round((totalActualHours / totalTargetHours) * 100)) : 0}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400"
                animate={{
                  width: `${totalTargetHours > 0 ? Math.min(100, (totalActualHours / totalTargetHours) * 100) : 0}%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Day Cards */}
          <div className="space-y-2">
            {DAYS.map((day, idx) => {
              const dayData = weekData.days[idx]
              const isToday = idx === todayIdx
              const isExpanded = expandedDay === idx

              return (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                >
                  <button
                    onClick={() => setExpandedDay(isExpanded ? null : idx)}
                    className={`focus-ring w-full rounded-xl border p-3 text-left transition-all ${
                      isToday
                        ? 'border-primary/40 bg-primary/5'
                        : 'border-border hover:border-primary/20'
                    } ${dayData.completed ? 'border-emerald-300/40 bg-emerald-50/50 dark:border-emerald-700/40 dark:bg-emerald-950/20' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                            dayData.completed
                              ? 'bg-emerald-500 text-white'
                              : isToday
                                ? 'bg-primary/20 text-primary'
                                : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {dayData.completed ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            day[0]
                          )}
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${isToday ? 'text-primary' : 'text-foreground'}`}>
                            {day}
                            {isToday && <span className="ml-1.5 text-[10px] text-primary/70">Today</span>}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(weekDates[idx])} &middot; {dayData.targetHours}h target
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {dayData.actualHours > 0 && (
                          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            {dayData.actualHours}h done
                          </span>
                        )}
                        <ChevronRight
                          className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 ml-4 space-y-4 rounded-xl border border-border/60 bg-muted/30 p-4">
                          {/* Target Hours Slider */}
                          <div className="space-y-2">
                            <label className="text-xs font-medium text-muted-foreground">
                              Daily Target: <span className="text-foreground">{dayData.targetHours}h</span>
                            </label>
                            <Slider
                              value={[dayData.targetHours]}
                              min={1}
                              max={12}
                              step={1}
                              onValueChange={([val]) => updateDay(idx, { targetHours: val })}
                              className="py-2"
                            />
                          </div>

                          {/* Actual Hours */}
                          <div className="space-y-2">
                            <label className="text-xs font-medium text-muted-foreground">
                              Actual Hours Studied
                            </label>
                            <div className="flex gap-2">
                              <Input
                                type="number"
                                min={0}
                                max={24}
                                value={dayData.actualHours || ''}
                                onChange={(e) =>
                                  updateDay(idx, {
                                    actualHours: Math.max(0, Number(e.target.value)),
                                    completed: Number(e.target.value) >= dayData.targetHours,
                                  })
                                }
                                placeholder="0"
                                className="h-9 w-24"
                              />
                              <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((h) => (
                                  <Button
                                    key={h}
                                    variant={dayData.actualHours >= h ? 'default' : 'outline'}
                                    size="sm"
                                    className="h-9 w-9 p-0 text-xs"
                                    onClick={() =>
                                      updateDay(idx, {
                                        actualHours: h,
                                        completed: h >= dayData.targetHours,
                                      })
                                    }
                                  >
                                    {h}h
                                  </Button>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Quick Toggle */}
                          <Button
                            variant={dayData.completed ? 'secondary' : 'outline'}
                            size="sm"
                            onClick={() =>
                              updateDay(idx, {
                                completed: !dayData.completed,
                                actualHours: !dayData.completed ? dayData.targetHours : 0,
                              })
                            }
                            className={`gap-1.5 w-full ${dayData.completed ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900 dark:text-emerald-300' : ''}`}
                          >
                            <Check className="h-3.5 w-3.5" />
                            {dayData.completed ? 'Completed!' : 'Mark as Complete'}
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {/* Reset */}
          <div className="mt-6 flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={resetWeek}
              className="gap-1.5 text-xs text-muted-foreground hover:text-destructive"
            >
              <RotateCcw className="h-3 w-3" />
              Reset This Week
            </Button>
          </div>
        </CardContent>
      </motion.div>
    </div>
  )
}
