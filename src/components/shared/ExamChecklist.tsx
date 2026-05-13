'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ListChecks, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react'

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

export default function ExamChecklist() {
  const [isOpen, setIsOpen] = useState(false)
  const [checked, setChecked] = useState<boolean[]>(new Array(defaultItems.length).fill(false))

  useEffect(() => {
    const loadState = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          const data: ChecklistState = JSON.parse(stored)
          if (data.items && data.items.length === defaultItems.length) {
            setChecked(data.items)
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
      return next
    })
  }

  const completedCount = checked.filter(Boolean).length
  const total = defaultItems.length
  const percentage = Math.round((completedCount / total) * 100)
  const circumference = 2 * Math.PI * 36
  const strokeDashoffset = circumference - (percentage / 100) * circumference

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
                <div className="h-full rounded-l-2xl border border-r-0 border-border bg-card p-5 shadow-xl shadow-primary/5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                      <ListChecks className="h-4 w-4 text-primary" />
                      Exam Checklist
                    </h3>
                    <span className="text-xs font-semibold text-primary">
                      {completedCount}/{total}
                    </span>
                  </div>

                  {/* Progress ring */}
                  <div className="mb-4 flex items-center gap-4">
                    <div className="relative h-20 w-20 shrink-0">
                      <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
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
                          stroke="currentColor"
                          strokeWidth="5"
                          strokeLinecap="round"
                          className="text-primary"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 0.5 }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-foreground">{percentage}%</span>
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <Progress value={percentage} className="h-2" />
                      <p className="text-xs text-muted-foreground">
                        {percentage === 100 ? '🎉 All done! You\'re ready!' : `${total - completedCount} task${total - completedCount !== 1 ? 's' : ''} remaining`}
                      </p>
                    </div>
                  </div>

                  {/* Checklist items */}
                  <div className="space-y-2">
                    {defaultItems.map((item, i) => (
                      <motion.label
                        key={item}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 transition-all ${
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
                        <span className={`text-sm transition-all ${
                          checked[i]
                            ? 'text-muted-foreground line-through'
                            : 'text-foreground'
                        }`}>
                          {item}
                        </span>
                        {checked[i] && (
                          <CheckCircle2 className="ml-auto h-3.5 w-3.5 text-primary" />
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
            className="focus-ring rounded-r-none rounded-l-xl border-l-0 border-border bg-card shadow-lg shadow-primary/5 transition-all hover:bg-primary/10 hover:border-primary/30"
          >
            {isOpen ? (
              <ChevronRight className="h-4 w-4 text-primary" />
            ) : (
              <ListChecks className="h-4 w-4 text-primary" />
            )}
          </Button>
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  )
}
