'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import {
  BarChart3,
  Trophy,
  RotateCcw,
  Save,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Award,
} from 'lucide-react'
import { toast } from 'sonner'

interface SubjectScore {
  name: string
  score: number
}

const DEFAULT_SUBJECTS: SubjectScore[] = [
  { name: 'Business Communication', score: 0 },
  { name: 'Legal Aptitude', score: 0 },
  { name: 'Economics', score: 0 },
  { name: 'Business Environment', score: 0 },
  { name: 'Accounting', score: 0 },
  { name: 'Business Management', score: 0 },
]

const STORAGE_KEY = 'missioncs-performance-calculator'

function getGrade(percentage: number): { grade: string; color: string; description: string } {
  if (percentage >= 75) return { grade: 'Distinction', color: 'text-emerald-600 dark:text-emerald-400', description: 'Outstanding performance! Keep it up!' }
  if (percentage >= 60) return { grade: 'First Class', color: 'text-blue-600 dark:text-blue-400', description: 'Excellent work! Almost there!' }
  if (percentage >= 50) return { grade: 'Second Class', color: 'text-amber-600 dark:text-amber-400', description: 'Good effort! Room for improvement.' }
  if (percentage >= 40) return { grade: 'Pass', color: 'text-orange-600 dark:text-orange-400', description: 'You passed! Push for higher scores.' }
  return { grade: 'Fail', color: 'text-red-600 dark:text-red-400', description: 'Don\'t give up! Try again with more focus.' }
}

function getBarColor(score: number): string {
  if (score >= 75) return 'bg-emerald-500'
  if (score >= 60) return 'bg-blue-500'
  if (score >= 50) return 'bg-amber-500'
  if (score >= 40) return 'bg-orange-500'
  return 'bg-red-500'
}

function getBarGradient(score: number): string {
  if (score >= 75) return 'from-emerald-400 to-emerald-600'
  if (score >= 60) return 'from-blue-400 to-blue-600'
  if (score >= 50) return 'from-amber-400 to-amber-600'
  if (score >= 40) return 'from-orange-400 to-orange-600'
  return 'from-red-400 to-red-600'
}

function loadScores(): SubjectScore[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : DEFAULT_SUBJECTS
  } catch {
    return DEFAULT_SUBJECTS
  }
}

function saveScores(scores: SubjectScore[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
  } catch {
    // ignore
  }
}

export default function PerformanceCalculator() {
  const [subjects, setSubjects] = useState<SubjectScore[]>(DEFAULT_SUBJECTS)

  useEffect(() => {
    // Load from localStorage after hydration to avoid mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate mount-only localStorage hydration
    setSubjects(loadScores())
  }, [])
  const [customSubject, setCustomSubject] = useState('')
  const showResult = useMemo(() => subjects.some((s) => s.score > 0), [subjects])

  const aggregate = subjects.length > 0
    ? Math.round(subjects.reduce((sum, s) => sum + s.score, 0) / subjects.length)
    : 0

  const passedCount = subjects.filter((s) => s.score >= 40).length
  const grade = getGrade(aggregate)
  const isPassed = aggregate >= 40 && subjects.every((s) => s.score >= 40)

  const updateScore = useCallback((index: number, score: number) => {
    setSubjects((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], score }
      saveScores(updated)
      return updated
    })
  }, [])

  const addSubject = useCallback(() => {
    if (!customSubject.trim()) return
    if (subjects.some((s) => s.name.toLowerCase() === customSubject.trim().toLowerCase())) {
      toast.error('Subject already exists!')
      return
    }
    const updated = [...subjects, { name: customSubject.trim(), score: 0 }]
    setSubjects(updated)
    saveScores(updated)
    setCustomSubject('')
    toast.success(`${customSubject.trim()} added!`)
  }, [customSubject, subjects])

  const removeSubject = useCallback((index: number) => {
    if (subjects.length <= 2) {
      toast.error('Need at least 2 subjects!')
      return
    }
    const updated = subjects.filter((_, i) => i !== index)
    setSubjects(updated)
    saveScores(updated)
    toast.success('Subject removed!')
  }, [subjects])

  const resetScores = useCallback(() => {
    const reset = subjects.map((s) => ({ ...s, score: 0 }))
    setSubjects(reset)
    saveScores(reset)
    toast.success('Scores reset!')
  }, [subjects])

  const resetAll = useCallback(() => {
    setSubjects(DEFAULT_SUBJECTS)
    saveScores(DEFAULT_SUBJECTS)
    setCustomSubject('')
    toast.success('Calculator reset to defaults!')
  }, [])



  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"
          >
            <BarChart3 className="h-7 w-7 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Performance Score Calculator
          </h2>
          <p className="mt-2 text-muted-foreground">
            Enter your subject-wise scores to calculate your aggregate percentage and grade.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {/* Subject inputs */}
          {subjects.map((subject, index) => (
            <motion.div
              key={`${subject.name}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card>
                <CardContent className="p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${getBarGradient(subject.score)} text-xs font-bold text-white`}>
                        {subject.score}
                      </div>
                      <span className="text-sm font-medium text-foreground">{subject.name}</span>
                    </div>
                    <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
                      <Slider
                        value={[subject.score]}
                        onValueChange={([val]) => updateScore(index, val)}
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        value={subject.score}
                        onChange={(e) => {
                          const val = Math.min(100, Math.max(0, parseInt(e.target.value) || 0))
                          updateScore(index, val)
                        }}
                        className="w-16 text-center text-sm"
                      />
                      <button
                        onClick={() => removeSubject(index)}
                        className="text-muted-foreground transition-colors hover:text-red-500"
                        aria-label={`Remove ${subject.name}`}
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${subject.score}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className={`h-full rounded-full ${getBarColor(subject.score)}`}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {/* Add custom subject */}
          <Card className="border-dashed">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Add a new subject..."
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSubject()}
                  className="flex-1"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addSubject}
                  disabled={!customSubject.trim()}
                >
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5">
                  <CardContent className="p-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Aggregate Score */}
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="relative mb-3">
                          <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/50" />
                            <motion.circle
                              cx="60" cy="60" r="52" fill="none"
                              stroke={isPassed ? 'url(#passGrad)' : '#ef4444'}
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={326.73}
                              initial={{ strokeDashoffset: 326.73 }}
                              animate={{ strokeDashoffset: 326.73 - (326.73 * aggregate) / 100 }}
                              transition={{ duration: 1.2, ease: 'easeOut' }}
                            />
                            <defs>
                              <linearGradient id="passGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#10b981" />
                                <stop offset="100%" stopColor="#059669" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-extrabold text-foreground">{aggregate}%</span>
                            <span className="text-xs text-muted-foreground">Aggregate</span>
                          </div>
                        </div>
                        <Badge
                          variant={isPassed ? 'default' : 'destructive'}
                          className={`text-sm ${isPassed ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}
                        >
                          {isPassed ? (
                            <><CheckCircle2 className="mr-1 h-3 w-3" /> PASSED</>
                          ) : (
                            <><XCircle className="mr-1 h-3 w-3" /> NEEDS IMPROVEMENT</>
                          )}
                        </Badge>
                      </div>

                      {/* Details */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Award className={`h-6 w-6 ${grade.color}`} />
                          <div>
                            <p className="text-xs text-muted-foreground">Overall Grade</p>
                            <p className={`text-xl font-bold ${grade.color}`}>{grade.grade}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-lg bg-muted/50 p-3 text-center">
                            <p className="text-xs text-muted-foreground">Total Subjects</p>
                            <p className="text-lg font-bold text-foreground">{subjects.length}</p>
                          </div>
                          <div className="rounded-lg bg-muted/50 p-3 text-center">
                            <p className="text-xs text-muted-foreground">Subjects Passed</p>
                            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{passedCount}</p>
                          </div>
                          <div className="rounded-lg bg-muted/50 p-3 text-center">
                            <p className="text-xs text-muted-foreground">Highest Score</p>
                            <p className="text-lg font-bold text-foreground">{Math.max(...subjects.map((s) => s.score))}</p>
                          </div>
                          <div className="rounded-lg bg-muted/50 p-3 text-center">
                            <p className="text-xs text-muted-foreground">Lowest Score</p>
                            <p className="text-lg font-bold text-foreground">{Math.min(...subjects.map((s) => s.score))}</p>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground italic">{grade.description}</p>

                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-primary" />
                          <span className="text-xs text-muted-foreground">
                            {aggregate >= 75
                              ? '🎯 Top performer! Consistent preparation is key.'
                              : aggregate >= 60
                                ? '📚 Great effort! Focus on weak subjects to improve.'
                                : aggregate >= 50
                                  ? '📝 Good start! Increase study hours for better results.'
                                  : aggregate >= 40
                                    ? '💪 You passed! Work on all subjects consistently.'
                                    : '⚡ Don\'t worry! Create a study plan and try again.'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={resetScores}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Scores
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={resetAll}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              Reset to Defaults
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
