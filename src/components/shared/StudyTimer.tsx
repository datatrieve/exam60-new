'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Timer, Play, Pause, RotateCcw, Coffee } from 'lucide-react'

type Mode = 'study' | 'break'

const STUDY_DURATION = 25 * 60 // 25 minutes
const BREAK_DURATION = 5 * 60  // 5 minutes
const SESSION_STORAGE_KEY = 'missioncs-timer-session'
const TOTAL_TIME_KEY = 'missioncs-timer-total-today'

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

function formatTotalTime(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h}h ${m}m`
  return `${m}m`
}

export default function StudyTimer() {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('study')
  const [timeLeft, setTimeLeft] = useState(STUDY_DURATION)
  const [isRunning, setIsRunning] = useState(false)
  const [justFinished, setJustFinished] = useState(false)
  const [sessionCount, setSessionCount] = useState(1)
  const [totalStudyTime, setTotalStudyTime] = useState(0)
  const [modeText, setModeText] = useState('Study')
  const [isAnimatingMode, setIsAnimatingMode] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const totalStudiedRef = useRef(0)

  const totalTime = mode === 'study' ? STUDY_DURATION : BREAK_DURATION
  const progress = ((totalTime - timeLeft) / totalTime) * 100
  const circumference = 2 * Math.PI * 46
  const strokeDashoffset = circumference - (progress / 100) * circumference

  // Load session count and today's study time from localStorage
  useEffect(() => {
    try {
      const storedSession = localStorage.getItem(SESSION_STORAGE_KEY)
      if (storedSession) setSessionCount(parseInt(storedSession, 10))

      const today = new Date().toDateString()
      const storedTime = localStorage.getItem(TOTAL_TIME_KEY)
      if (storedTime) {
        const data = JSON.parse(storedTime)
        if (data.date === today) {
          setTotalStudyTime(data.totalSeconds)
          totalStudiedRef.current = data.totalSeconds
        }
      }
    } catch {
      // ignore
    }
  }, [])

  const saveTotalTime = useCallback((seconds: number) => {
    try {
      const today = new Date().toDateString()
      localStorage.setItem(TOTAL_TIME_KEY, JSON.stringify({ date: today, totalSeconds: seconds }))
    } catch {
      // ignore
    }
  }, [])

  // Typing animation for mode text
  useEffect(() => {
    const target = mode === 'study' ? 'Study' : 'Break'
    setIsAnimatingMode(true)
    setModeText('')

    let currentIndex = 0
    const typeInterval = setInterval(() => {
      if (currentIndex < target.length) {
        setModeText(target.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        setIsAnimatingMode(false)
        clearInterval(typeInterval)
      }
    }, 60)

    return () => clearInterval(typeInterval)
  }, [mode])

  const handleFinish = useCallback(() => {
    setIsRunning(false)
    setJustFinished(true)
    setTimeout(() => setJustFinished(false), 3000)
  }, [])

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleFinish()
            return 0
          }
          return prev - 1
        })
        // Track study time
        if (mode === 'study') {
          totalStudiedRef.current += 1
          setTotalStudyTime(totalStudiedRef.current)
        }
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
      // Save total time when timer stops
      if (mode === 'study') {
        saveTotalTime(totalStudiedRef.current)
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, handleFinish, mode, saveTotalTime])

  const toggleTimer = () => setIsRunning((prev) => !prev)

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(mode === 'study' ? STUDY_DURATION : BREAK_DURATION)
    setJustFinished(false)
    // Save when resetting
    if (mode === 'study') {
      saveTotalTime(totalStudiedRef.current)
    }
  }

  const switchMode = () => {
    // Increment session when switching from study to break
    if (mode === 'study' && progress > 10) {
      const newSession = sessionCount + 1
      setSessionCount(newSession)
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, newSession.toString())
      } catch {
        // ignore
      }
      saveTotalTime(totalStudiedRef.current)
    }

    const nextMode = mode === 'study' ? 'break' : 'study'
    setMode(nextMode)
    setTimeLeft(nextMode === 'study' ? STUDY_DURATION : BREAK_DURATION)
    setIsRunning(false)
    setJustFinished(false)
  }

  return (
    <div className="fixed bottom-24 right-4 z-40">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0, scale: 0.9 }}
              animate={{ width: 260, opacity: 1, scale: 1 }}
              exit={{ width: 0, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="mb-2 overflow-hidden"
            >
              <CollapsibleContent asChild>
                <motion.div
                  className={`overflow-hidden rounded-2xl border shadow-xl bg-gradient-to-b from-primary/5 to-transparent ${
                    justFinished
                      ? 'border-primary shadow-primary/30'
                      : 'border-border shadow-primary/10'
                  }`}
                  animate={
                    justFinished
                      ? {
                          boxShadow: [
                            '0 0 0 0 rgba(16, 185, 129, 0.4)',
                            '0 0 0 12px rgba(16, 185, 129, 0)',
                          ],
                        }
                      : {}
                  }
                  transition={
                    justFinished
                      ? { duration: 0.8, repeat: Infinity, repeatType: 'reverse' }
                      : {}
                  }
                >
                  <div className="p-4">
                    {/* Mode label with typing animation */}
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={isRunning ? { scale: [1, 1.15, 1] } : {}}
                          transition={isRunning ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : {}}
                        >
                          {mode === 'study' ? (
                            <Timer className="h-4 w-4 text-primary" />
                          ) : (
                            <Coffee className="h-4 w-4 text-amber-500" />
                          )}
                        </motion.div>
                        <span className={`text-xs font-bold uppercase tracking-wider ${
                          mode === 'study' ? 'text-primary' : 'text-amber-500'
                        }`}>
                          {modeText}
                          {isAnimatingMode && <span className="typing-cursor" />}
                        </span>
                      </div>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        Session {sessionCount}
                      </span>
                    </div>

                    {/* Timer display with circular SVG progress ring */}
                    <div className="relative mx-auto mb-3 flex items-center justify-center">
                      <div className="relative h-28 w-28">
                        <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="46"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            className="text-muted"
                          />
                          <motion.circle
                            cx="50"
                            cy="50"
                            r="46"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            className={mode === 'study' ? 'text-primary' : 'text-amber-500'}
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 0.3 }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={timeLeft}
                              initial={{ y: -5, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: 5, opacity: 0 }}
                              transition={{ duration: 0.15 }}
                              className={`font-mono text-2xl font-bold tabular-nums ${
                                timeLeft < 60 && mode === 'study'
                                  ? 'text-destructive'
                                  : 'text-foreground'
                              }`}
                            >
                              {formatTime(timeLeft)}
                            </motion.span>
                          </AnimatePresence>
                          <span className={`text-[10px] font-medium ${mode === 'study' ? 'text-primary/60' : 'text-amber-500/60'}`}>
                            {mode === 'study' ? 'Focusing' : 'Resting'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={resetTimer}
                        className="focus-ring h-9 w-9"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        onClick={toggleTimer}
                        className={`focus-ring h-10 w-10 gap-2 ${
                          mode === 'study'
                            ? 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25'
                            : 'bg-amber-500 hover:bg-amber-600 shadow-lg shadow-amber-500/25'
                        } text-white`}
                      >
                        {isRunning ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={switchMode}
                        className="focus-ring h-9 text-xs text-muted-foreground hover:text-foreground"
                      >
                        Switch
                      </Button>
                    </div>

                    {/* Total study time today */}
                    <div className="mt-3 text-center">
                      <p className="text-[11px] text-muted-foreground">
                        Today: <span className="font-semibold text-foreground">{formatTotalTime(totalStudyTime)}</span> studied
                      </p>
                    </div>

                    {/* Pulse when finished */}
                    {justFinished && (
                      <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 text-center text-xs font-medium text-primary"
                      >
                        {mode === 'study'
                          ? '🎉 Study session complete! Take a break.'
                          : '☕ Break over! Time to study.'}
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              </CollapsibleContent>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-end">
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className={`focus-ring rounded-full shadow-lg transition-all ${
                isOpen
                  ? 'bg-primary text-primary-foreground shadow-primary/25'
                  : 'bg-card border-border shadow-primary/10 hover:bg-primary/10 hover:border-primary/30'
              }`}
            >
              <motion.div
                animate={isRunning && !isOpen ? { scale: [1, 1.2, 1] } : {}}
                transition={isRunning && !isOpen ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
              >
                <Timer className="h-4 w-4" />
              </motion.div>
            </Button>
          </CollapsibleTrigger>
        </div>
      </Collapsible>
    </div>
  )
}
