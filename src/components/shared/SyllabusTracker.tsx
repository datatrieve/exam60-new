'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Filter,
  RotateCcw,
  ListChecks,
  Target,
} from 'lucide-react'
import { toast } from 'sonner'

type TopicStatus = 'not_started' | 'in_progress' | 'completed'

interface Topic {
  id: string
  name: string
  status: TopicStatus
}

interface Subject {
  id: string
  name: string
  topics: Topic[]
}

const STORAGE_KEY = 'missioncs-syllabus-tracker'

const SYLLABUS_DATA: Subject[] = [
  {
    id: 'cseet-bel',
    name: 'Business Environment & Law',
    topics: [
      'Indian Regulatory Environment', 'Business Forms & Structures', 'Company Law',
      'Contract Act', 'Sale of Goods Act', 'Negotiable Instruments', 'Consumer Protection',
      'Intellectual Property Rights', 'Information Technology Act', 'Foreign Trade Policy',
    ].map((name, i) => ({ id: `bel-${i}`, name, status: 'not_started' as TopicStatus })),
  },
  {
    id: 'cseet-bm',
    name: 'Business Management',
    topics: [
      'Nature of Management', 'Planning', 'Organizing', 'Staffing',
      'Directing', 'Controlling', 'Leadership', 'Motivation', 'Communication',
      'Strategic Management', 'Business Ethics & CSR',
    ].map((name, i) => ({ id: `bm-${i}`, name, status: 'not_started' as TopicStatus })),
  },
  {
    id: 'cseet-eco',
    name: 'Economics',
    topics: [
      'Micro Economics Basics', 'Demand & Supply', 'Production & Cost',
      'Market Structures', 'National Income', 'Money & Banking',
      'Fiscal Policy', 'Monetary Policy', 'International Trade', 'Economic Reforms',
    ].map((name, i) => ({ id: `eco-${i}`, name, status: 'not_started' as TopicStatus })),
  },
  {
    id: 'cseet-la',
    name: 'Legal Aptitude',
    topics: [
      'Legal Terms & Maxims', 'Constitutional Law', 'Administrative Law',
      'Law of Torts', 'Family Law', 'Property Law', 'Criminal Law',
      'Civil Procedure', 'Legal Reasoning', 'Legal GK',
    ].map((name, i) => ({ id: `la-${i}`, name, status: 'not_started' as TopicStatus })),
  },
  {
    id: 'cseet-cc',
    name: 'Business Communication',
    topics: [
      'Communication Process', 'Types of Communication', 'Business Letters',
      'Report Writing', 'Presentation Skills', 'Meeting & Conference',
      'Email Etiquette', 'Drafting Skills', 'Comprehension', 'Grammar & Vocabulary',
    ].map((name, i) => ({ id: `cc-${i}`, name, status: 'not_started' as TopicStatus })),
  },
]

function loadData(): Subject[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const saved: Record<string, TopicStatus> = JSON.parse(data)
      return SYLLABUS_DATA.map((subject) => ({
        ...subject,
        topics: subject.topics.map((topic) => ({
          ...topic,
          status: saved[topic.id] || 'not_started',
        })),
      }))
    }
  } catch {
    // ignore
  }
  return SYLLABUS_DATA
}

function saveData(subjects: Subject[]) {
  try {
    const map: Record<string, TopicStatus> = {}
    subjects.forEach((s) => {
      s.topics.forEach((t) => {
        map[t.id] = t.status
      })
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    // ignore
  }
}

function getStatusIcon(status: TopicStatus) {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
    case 'in_progress':
      return <Clock className="h-4 w-4 text-amber-500" />
    default:
      return <Circle className="h-4 w-4 text-muted-foreground/50" />
  }
}

function getStatusBadge(status: TopicStatus) {
  switch (status) {
    case 'completed':
      return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400">Completed</Badge>
    case 'in_progress':
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-400">In Progress</Badge>
    default:
      return <Badge variant="secondary">Not Started</Badge>
  }
}

function cycleStatus(current: TopicStatus): TopicStatus {
  switch (current) {
    case 'not_started': return 'in_progress'
    case 'in_progress': return 'completed'
    case 'completed': return 'not_started'
  }
}

export default function SyllabusTracker() {
  const [subjects, setSubjects] = useState<Subject[]>(SYLLABUS_DATA)

  useEffect(() => {
    // Load from localStorage after hydration to avoid mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate mount-only localStorage hydration
    setSubjects(loadData())
  }, [])
  const [filterSubject, setFilterSubject] = useState<string | null>(null)
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null)

  const allTopics = useMemo(() => subjects.flatMap((s) => s.topics), [subjects])
  const totalTopics = allTopics.length
  const completedTopics = allTopics.filter((t) => t.status === 'completed').length
  const inProgressTopics = allTopics.filter((t) => t.status === 'in_progress').length
  const overallPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0

  const displayedSubjects = filterSubject
    ? subjects.filter((s) => s.id === filterSubject)
    : subjects

  const updateTopicStatus = useCallback((topicId: string, newStatus: TopicStatus) => {
    setSubjects((prev) => {
      const updated = prev.map((s) => ({
        ...s,
        topics: s.topics.map((t) =>
          t.id === topicId ? { ...t, status: newStatus } : t
        ),
      }))
      saveData(updated)
      return updated
    })
  }, [])

  const cycleTopic = useCallback((topicId: string, currentStatus: TopicStatus) => {
    const newStatus = cycleStatus(currentStatus)
    updateTopicStatus(topicId, newStatus)
    const labels: Record<TopicStatus, string> = {
      not_started: 'marked as not started',
      in_progress: 'marked as in progress',
      completed: 'marked as completed! 🎉',
    }
    toast.success(`Topic ${labels[newStatus]}`)
  }, [updateTopicStatus])

  const resetAll = useCallback(() => {
    const reset = SYLLABUS_DATA.map((s) => ({
      ...s,
      topics: s.topics.map((t) => ({ ...t, status: 'not_started' as TopicStatus })),
    }))
    setSubjects(reset)
    saveData(reset)
    toast.success('Syllabus tracker reset!')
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
            <ListChecks className="h-7 w-7 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            CS Exam Syllabus Tracker
          </h2>
          <p className="mt-2 text-muted-foreground">
            Track your syllabus completion. Click topics to cycle through statuses.
          </p>
        </div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8"
        >
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5">
            <CardContent className="p-6">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                {/* Circular Progress */}
                <div className="relative shrink-0">
                  <svg className="h-28 w-28 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/30" />
                    <motion.circle
                      cx="60" cy="60" r="50" fill="none"
                      stroke="url(#syllabusGrad)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={314.16}
                      initial={{ strokeDashoffset: 314.16 }}
                      animate={{ strokeDashoffset: 314.16 - (314.16 * overallPercent) / 100 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                    <defs>
                      <linearGradient id="syllabusGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-extrabold text-foreground">{overallPercent}%</span>
                    <span className="text-[10px] text-muted-foreground">Complete</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid flex-1 grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-xl font-bold text-foreground">{totalTopics}</p>
                    <p className="text-xs text-muted-foreground">Total Topics</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/20">
                    <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{completedTopics}</p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-3 dark:bg-amber-950/20">
                    <p className="text-xl font-bold text-amber-600 dark:text-amber-400">{inProgressTopics}</p>
                    <p className="text-xs text-muted-foreground">In Progress</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Filter */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <button
            onClick={() => setFilterSubject(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              filterSubject === null ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            All Subjects
          </button>
          {subjects.map((s) => {
            const sCompleted = s.topics.filter((t) => t.status === 'completed').length
            const sTotal = s.topics.length
            return (
              <button
                key={s.id}
                onClick={() => setFilterSubject(filterSubject === s.id ? null : s.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  filterSubject === s.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {s.name} ({sCompleted}/{sTotal})
              </button>
            )
          })}
        </div>

        {/* Subject Cards */}
        <div className="mt-6 space-y-4">
          <AnimatePresence>
            {displayedSubjects.map((subject, sIdx) => {
              const sCompleted = subject.topics.filter((t) => t.status === 'completed').length
              const sTotal = subject.topics.length
              const sPercent = Math.round((sCompleted / sTotal) * 100)
              const isExpanded = expandedSubject === subject.id

              return (
                <motion.div
                  key={subject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: sIdx * 0.05 }}
                >
                  <Card className="overflow-hidden">
                    <button
                      onClick={() => setExpandedSubject(isExpanded ? null : subject.id)}
                      className="w-full text-left"
                    >
                      <CardContent className="p-4 sm:p-5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${sPercent === 100 ? 'bg-emerald-100 dark:bg-emerald-950/40' : 'bg-primary/10'}`}>
                              <BookOpen className={`h-4 w-4 ${sPercent === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'text-primary'}`} />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold text-foreground">{subject.name}</h3>
                              <p className="text-xs text-muted-foreground">{sCompleted}/{sTotal} topics</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {getStatusBadge(sPercent === 100 ? 'completed' : sPercent > 0 ? 'in_progress' : 'not_started')}
                            <svg className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                          </div>
                        </div>
                        <Progress value={sPercent} className="mt-3 h-1.5" />
                      </CardContent>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-border px-4 py-3 sm:px-5">
                            <div className="grid gap-1.5 sm:grid-cols-2">
                              {subject.topics.map((topic, tIdx) => (
                                <motion.button
                                  key={topic.id}
                                  initial={{ opacity: 0, x: -5 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: tIdx * 0.02 }}
                                  onClick={() => cycleTopic(topic.id, topic.status)}
                                  className="flex items-center gap-2 rounded-lg border border-border/50 p-2.5 text-left transition-all hover:border-primary/30 hover:bg-primary/5"
                                >
                                  {getStatusIcon(topic.status)}
                                  <span className={`flex-1 text-xs font-medium ${
                                    topic.status === 'completed' ? 'text-muted-foreground line-through' :
                                    topic.status === 'in_progress' ? 'text-amber-700 dark:text-amber-400' :
                                    'text-foreground'
                                  }`}>
                                    {topic.name}
                                  </span>
                                </motion.button>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Reset */}
        <div className="mt-6 flex justify-center">
          <Button variant="outline" size="sm" onClick={resetAll} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset All Progress
          </Button>
        </div>
      </div>
    </section>
  )
}
