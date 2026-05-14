'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  Bell,
  BellRing,
  Calendar,
  Flame,
  Plus,
  Trash2,
  Check,
  Clock,
  Timer,
} from 'lucide-react'
import { toast } from 'sonner'

interface Reminder {
  id: string
  time: string // HH:MM format
  label: string
  enabled: boolean
}

interface StudyDay {
  date: string // YYYY-MM-DD
  studied: boolean
}

const STORAGE_KEY = 'missioncs-study-reminders'
const DAYS_KEY = 'missioncs-study-days'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

function loadReminders(): Reminder[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function saveReminders(reminders: Reminder[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders))
  } catch {
    // ignore
  }
}

function loadStudyDays(): StudyDay[] {
  try {
    return JSON.parse(localStorage.getItem(DAYS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveStudyDays(days: StudyDay[]) {
  try {
    localStorage.setItem(DAYS_KEY, JSON.stringify(days))
  } catch {
    // ignore
  }
}

function getTodayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function calcStreak(studyDays: StudyDay[]): number {
  const sortedDates = studyDays
    .filter((d) => d.studied)
    .map((d) => d.date)
    .sort()
    .reverse()

  if (sortedDates.length === 0) return 0

  const today = getTodayStr()
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`

  if (sortedDates[0] !== today && sortedDates[0] !== yesterdayStr) return 0

  let streak = 1
  for (let i = 1; i < sortedDates.length; i++) {
    const prev = new Date(sortedDates[i - 1])
    const curr = new Date(sortedDates[i])
    const diff = (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24)
    if (diff === 1) {
      streak++
    } else {
      break
    }
  }
  return streak
}

function getMonthCalendar(year: number, month: number): (number | null)[][] {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const weeks: (number | null)[][] = []

  let week: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) week.push(null)
  for (let d = 1; d <= daysInMonth; d++) {
    week.push(d)
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null)
    weeks.push(week)
  }
  return weeks
}

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function StudyReminder() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [studyDays, setStudyDays] = useState<StudyDay[]>([])

  useEffect(() => {
    // Load from localStorage after hydration to avoid mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate mount-only localStorage hydration
    setReminders(loadReminders())
    setStudyDays(loadStudyDays())
  }, [])
  const [newTime, setNewTime] = useState('09:00')
  const [newLabel, setNewLabel] = useState('')
  const [calMonth, setCalMonth] = useState(new Date().getMonth())
  const [calYear, setCalYear] = useState(new Date().getFullYear())
  const [notifiedReminders, setNotifiedReminders] = useState<Set<string>>(new Set())
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const streak = calcStreak(studyDays)
  const todayStr = getTodayStr()
  const todayStudied = studyDays.some((d) => d.date === todayStr && d.studied)
  const totalStudyDays = studyDays.filter((d) => d.studied).length

  const markTodayStudied = useCallback(() => {
    const existing = studyDays.find((d) => d.date === todayStr)
    let updated: StudyDay[]
    if (existing) {
      if (existing.studied) return
      updated = studyDays.map((d) => d.date === todayStr ? { ...d, studied: true } : d)
      toast.success('Great job! Today marked as studied! 🔥')
    } else {
      updated = [...studyDays, { date: todayStr, studied: true }]
      toast.success('Great job! Today marked as studied! 🔥')
    }
    setStudyDays(updated)
    saveStudyDays(updated)
  }, [studyDays, todayStr])

  const addReminder = useCallback(() => {
    if (!newLabel.trim()) {
      toast.error('Please enter a label for the reminder!')
      return
    }
    const reminder: Reminder = {
      id: generateId(),
      time: newTime,
      label: newLabel.trim(),
      enabled: true,
    }
    const updated = [...reminders, reminder]
    setReminders(updated)
    saveReminders(updated)
    setNewLabel('')
    toast.success(`Reminder set for ${newTime}!`)
  }, [newTime, newLabel, reminders])

  const toggleReminder = useCallback((id: string) => {
    const updated = reminders.map((r) =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    )
    setReminders(updated)
    saveReminders(updated)
  }, [reminders])

  const deleteReminder = useCallback((id: string) => {
    const updated = reminders.filter((r) => r.id !== id)
    setReminders(updated)
    saveReminders(updated)
    toast.success('Reminder deleted!')
  }, [reminders])

  // Notification checker
  useEffect(() => {
    const check = () => {
      const now = new Date()
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      reminders.forEach((r) => {
        if (r.enabled && r.time === currentTime && !notifiedReminders.has(r.id)) {
          toast(r.label, {
            description: `Study reminder: ${r.time}`,
            icon: <BellRing className="h-5 w-5 text-amber-500" />,
            duration: 8000,
          })
          setNotifiedReminders((prev) => new Set(prev).add(r.id))
        }
      })
    }
    check()
    timerRef.current = setInterval(check, 30000) // Check every 30s
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [reminders, notifiedReminders])

  // Reset notified reminders when minute changes
  useEffect(() => {
    const interval = setInterval(() => {
      setNotifiedReminders(new Set())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const calendar = getMonthCalendar(calYear, calMonth)
  const monthName = new Date(calYear, calMonth).toLocaleString('default', { month: 'long', year: 'numeric' })
  const studyDaySet = new Set(studyDays.filter((d) => d.studied).map((d) => d.date))

  const prevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11)
      setCalYear(calYear - 1)
    } else {
      setCalMonth(calMonth - 1)
    }
  }

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0)
      setCalYear(calYear + 1)
    } else {
      setCalMonth(calMonth + 1)
    }
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10"
          >
            <Bell className="h-7 w-7 text-amber-500" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Study Reminder
          </h2>
          <p className="mt-2 text-muted-foreground">
            Set daily study reminders and track your consistency streak.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Left Column - Reminders */}
          <div className="space-y-4">
            {/* Streak Card */}
            <Card className="border-amber-200 bg-gradient-to-br from-amber-50/50 to-transparent dark:border-amber-900">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white">
                      <Flame className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold text-foreground">{streak}</p>
                      <p className="text-xs text-muted-foreground">Day Streak</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-foreground">{totalStudyDays}</p>
                    <p className="text-xs text-muted-foreground">Total study days</p>
                  </div>
                </div>
                <Button
                  onClick={markTodayStudied}
                  disabled={todayStudied}
                  className="mt-4 w-full gap-2 bg-emerald-500 hover:bg-emerald-600"
                  size="sm"
                >
                  {todayStudied ? (
                    <><Check className="h-4 w-4" /> Studied Today!</>
                  ) : (
                    <><Plus className="h-4 w-4" /> Mark Today as Studied</>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Add Reminder */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Plus className="h-4 w-4 text-primary" />
                  Add Reminder
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full"
                />
                <Input
                  placeholder="e.g., Evening revision session"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addReminder()}
                />
                <Button onClick={addReminder} className="w-full gap-2" size="sm">
                  <BellRing className="h-4 w-4" />
                  Set Reminder
                </Button>
              </CardContent>
            </Card>

            {/* Reminders List */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  Your Reminders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AnimatePresence>
                  {reminders.length === 0 ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">
                      No reminders set yet. Add one above!
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {reminders.map((reminder) => (
                        <motion.div
                          key={reminder.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10, height: 0 }}
                          className="flex items-center gap-3 rounded-lg border border-border p-3"
                        >
                          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${reminder.enabled ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                            <Timer className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className={`text-sm font-medium ${reminder.enabled ? 'text-foreground' : 'text-muted-foreground line-through'}`}>
                              {reminder.label}
                            </p>
                            <p className="text-xs text-muted-foreground">{reminder.time}</p>
                          </div>
                          <Switch
                            checked={reminder.enabled}
                            onCheckedChange={() => toggleReminder(reminder.id)}
                          />
                          <button
                            onClick={() => deleteReminder(reminder.id)}
                            className="text-muted-foreground transition-colors hover:text-red-500"
                            aria-label={`Delete ${reminder.label}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Calendar */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Study Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Month navigation */}
              <div className="mb-4 flex items-center justify-between">
                <Button variant="ghost" size="sm" onClick={prevMonth}>
                  &larr;
                </Button>
                <span className="text-sm font-semibold text-foreground">{monthName}</span>
                <Button variant="ghost" size="sm" onClick={nextMonth}>
                  &rarr;
                </Button>
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {DAY_LABELS.map((day) => (
                  <div key={day} className="flex h-8 items-center justify-center text-xs font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
                {calendar.flat().map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="h-8" />
                  }
                  const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                  const isStudied = studyDaySet.has(dateStr)
                  const isToday = dateStr === todayStr

                  return (
                    <div
                      key={dateStr}
                      className={`flex h-8 items-center justify-center rounded-md text-xs font-medium transition-colors ${
                        isToday
                          ? 'ring-2 ring-primary ring-offset-1'
                          : ''
                      } ${
                        isStudied
                          ? 'bg-emerald-500 text-white'
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {day}
                    </div>
                  )
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-sm bg-emerald-500" />
                  <span>Studied</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-sm ring-2 ring-primary ring-offset-1" />
                  <span>Today</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
