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

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export default function StudyTimer() {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('study')
  const [timeLeft, setTimeLeft] = useState(STUDY_DURATION)
  const [isRunning, setIsRunning] = useState(false)
  const [justFinished, setJustFinished] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const totalTime = mode === 'study' ? STUDY_DURATION : BREAK_DURATION
  const progress = ((totalTime - timeLeft) / totalTime) * 100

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
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, handleFinish])

  const toggleTimer = () => setIsRunning((prev) => !prev)

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(mode === 'study' ? STUDY_DURATION : BREAK_DURATION)
    setJustFinished(false)
  }

  const switchMode = () => {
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
              animate={{ width: 240, opacity: 1, scale: 1 }}
              exit={{ width: 0, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="mb-2 overflow-hidden"
            >
              <CollapsibleContent asChild>
                <motion.div
                  className={`overflow-hidden rounded-2xl border shadow-xl ${
                    justFinished
                      ? 'border-primary bg-primary/10 shadow-primary/30'
                      : 'border-border bg-card shadow-primary/10'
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
                    {/* Mode label */}
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {mode === 'study' ? (
                          <Timer className="h-4 w-4 text-primary" />
                        ) : (
                          <Coffee className="h-4 w-4 text-amber-500" />
                        )}
                        <span className={`text-xs font-bold uppercase tracking-wider ${
                          mode === 'study' ? 'text-primary' : 'text-amber-500'
                        }`}>
                          {mode === 'study' ? 'Study' : 'Break'}
                        </span>
                      </div>
                      <button
                        onClick={switchMode}
                        className="text-xs text-muted-foreground transition-colors hover:text-primary"
                      >
                        Switch
                      </button>
                    </div>

                    {/* Timer display */}
                    <div className="relative mb-3">
                      <div className="text-center">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={timeLeft}
                            initial={{ y: -5, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 5, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className={`font-mono text-4xl font-bold tabular-nums ${
                              timeLeft < 60 && mode === 'study'
                                ? 'text-destructive'
                                : 'text-foreground'
                            }`}
                          >
                            {formatTime(timeLeft)}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      {/* Progress ring */}
                      <div className="mx-auto mt-2 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            mode === 'study' ? 'bg-primary' : 'bg-amber-500'
                          }`}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={resetTimer}
                        className="h-9 w-9 focus-ring"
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
                    </div>

                    {/* Pulse when finished */}
                    {justFinished && (
                      <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-center text-xs font-medium text-primary"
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
              <Timer className="h-4 w-4" />
            </Button>
          </CollapsibleTrigger>
        </div>
      </Collapsible>
    </div>
  )
}
