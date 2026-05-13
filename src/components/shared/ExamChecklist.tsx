'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ListChecks, ChevronRight, ChevronLeft, CheckCircle2, PartyPopper, Sparkles } from 'lucide-react'

const STORAGE_KEY = 'missioncs-exam-checklist'

const defaultItems = [
  'Register for exam',
  'Complete all chapter tests',
  'Review weak topics',
  'Practice full syllabus mocks',
  'Revise suggested answers',
  'Check exam center details',
]

interface ChecklistState {
  items: boolean[]
}

const CONFETTI_COLORS = [
  'bg-emerald-400',
  'bg-emerald-500',
  'bg-amber-400',
  'bg-amber-500',
  'bg-teal-400',
  'bg-rose-400',
  'bg-primary',
]

function ConfettiEffect() {
  const particles = useMemo(() =>
    Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 120,
      y: -(40 + Math.random() * 60),
      rotation: Math.random() * 360,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 0.3,
      size: 4 + Math.random() * 4,
    })), [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${p.color}`}
          style={{
            width: p.size,
            height: p.size,
            top: '50%',
            left: '50%',
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: 0,
            scale: 0,
            rotate: p.rotation,
          }}
          transition={{
            duration: 1 + Math.random() * 0.5,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

export default function ExamChecklist() {
  const [isOpen, setIsOpen] = useState(false)
  const [checked, setChecked] = useState<boolean[]>(new Array(defaultItems.length).fill(false))
  const [showConfetti, setShowConfetti] = useState(false)
  const [wasAlreadyComplete, setWasAlreadyComplete] = useState(false)

  useEffect(() => {
    const loadState = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          const data: ChecklistState = JSON.parse(stored)
          if (data.items && data.items.length === defaultItems.length) {
            setChecked(data.items)
            if (data.items.every(Boolean)) {
              setWasAlreadyComplete(true)
            }
          }
        }
      } catch {
        // ignore parse errors
      }
    }
    loadState()
  }, [])

  const saveState = useCallback((newChecked: boolean[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: newChecked }))
    } catch {
      // ignore storage errors
    }
  }, [])

  const handleToggle = (index: number) => {
    setChecked((prev) => {
      const next = [...prev]
      next[index] = !next[index]
      saveState(next)
      // Check if just reached 100%
      if (next.every(Boolean) && !prev.every(Boolean)) {
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 2000)
      }
      return next
    })
  }

  const completedCount = checked.filter(Boolean).length
  const total = defaultItems.length
  const percentage = Math.round((completedCount / total) * 100)
  const circumference = 2 * Math.PI * 36
  const strokeDashoffset = circumference - (percentage / 100) * circumference
  const isComplete = percentage === 100

  return (
    <div className="fixed right-0 top-1/2 z-40 -translate-y-1/2">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <CollapsibleContent asChild>
                <div className="glass-card relative h-full rounded-l-2xl border-r-0 p-5 shadow-xl shadow-primary/5" style={{ borderColor: 'oklch(0.596 0.145 163.225 / 0.15)' }}>
                  {/* Gradient top border */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 rounded-tl-2xl bg-gradient-to-r from-primary via-accent to-primary" />

                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <ListChecks className="h-4 w-4 text-primary" />
                      </motion.div>
                      Exam Checklist
                    </h3>
                    <motion.span
                      key={percentage}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary tabular-nums"
                    >
                      {completedCount}/{total}
                    </motion.span>
                  </div>

                  {/* Progress ring with enhanced gradient */}
                  <div className="relative mb-4 flex items-center gap-4">
                    <div className={`relative h-20 w-20 shrink-0 ${percentage > 50 ? 'progress-ring-glow' : ''}`}>
                      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                        <defs>
                          <linearGradient id="checklist-progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="50%" stopColor="#34d399" />
                            <stop offset="100%" stopColor="#f59e0b" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="5"
                          className="text-muted"
                        />
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="36"
                          fill="none"
                          stroke="url(#checklist-progress-gradient)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span
                          key={percentage}
                          initial={{ scale: 1.15 }}
                          animate={{ scale: 1 }}
                          className="text-lg font-bold text-foreground tabular-nums"
                        >
                          {percentage}%
                        </motion.span>
                        {isComplete && (
                          <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                          >
                            <PartyPopper className="mt-0.5 h-3 w-3 text-primary" />
                          </motion.div>
                        )}
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <Progress value={percentage} className="h-2" />
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={isComplete ? 'complete' : 'remaining'}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          transition={{ duration: 0.2 }}
                          className="text-xs text-muted-foreground"
                        >
                          {isComplete
                            ? ''
                            : `${total - completedCount} task${total - completedCount !== 1 ? 's' : ''} remaining`}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Celebration text */}
                  <AnimatePresence>
                    {isComplete && !wasAlreadyComplete && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className="mb-3 flex items-center justify-center gap-1.5"
                      >
                        <PartyPopper className="h-4 w-4 text-primary" />
                        <span className="text-sm font-bold gradient-text-animated">
                          All tasks completed! 🎉
                        </span>
                      </motion.div>
                    )}
                    {isComplete && wasAlreadyComplete && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mb-3 flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span className="text-sm font-bold gradient-text-animated">
                          All tasks completed! 🎉
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Confetti effect */}
                  <AnimatePresence>
                    {showConfetti && <ConfettiEffect />}
                  </AnimatePresence>

                  {/* Checklist items with staggered animation and spring checkmarks */}
                  <div className="space-y-2">
                    {defaultItems.map((item, i) => (
                      <motion.label
                        key={item}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className={`group flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 transition-all duration-200 ${
                          checked[i]
                            ? 'border-primary/20 bg-primary/5'
                            : 'border-border hover:border-primary/20 hover:bg-muted/50'
                        }`}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Checkbox
                          checked={checked[i]}
                          onCheckedChange={() => handleToggle(i)}
                          className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <span className={`text-sm transition-all duration-200 ${
                          checked[i]
                            ? 'text-muted-foreground line-through'
                            : 'text-foreground'
                        }`}>
                          {item}
                        </span>
                        {checked[i] && (
                          <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                            className="ml-auto"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                          </motion.div>
                        )}
                      </motion.label>
                    ))}
                  </div>
                </div>
              </CollapsibleContent>
            </motion.div>
          )}
        </AnimatePresence>

        <CollapsibleTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="focus-ring rounded-r-none rounded-l-xl border-l-0 border-primary/20 bg-card shadow-lg shadow-primary/5 transition-all duration-200 hover:bg-primary/10 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
          >
            {isOpen ? (
              <ChevronRight className="h-4 w-4 text-primary" />
            ) : (
              <div className="relative">
                <ListChecks className="h-4 w-4 text-primary" />
                {percentage > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-primary"
                    style={{
                      background: isComplete
                        ? 'linear-gradient(135deg, #10b981, #f59e0b)'
                        : 'var(--primary)',
                    }}
                  />
                )}
              </div>
            )}
          </Button>
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  )
}
