'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  ClipboardCheck,
  FileText,
  Clock,
  Lightbulb,
  CheckCircle2,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Package,
  Pen,
  GraduationCap,
  AlertTriangle,
  Star,
} from 'lucide-react'
import { toast } from 'sonner'

interface ChecklistItem {
  id: string
  text: string
  checked: boolean
}

interface ChecklistSection {
  id: string
  title: string
  icon: React.ReactNode
  color: string
  items: ChecklistItem[]
}

const STORAGE_KEY = 'missioncs-exam-day-checklist'

const INITIAL_SECTIONS: ChecklistSection[] = [
  {
    id: 'documents',
    title: 'Documents to Carry',
    icon: <FileText className="h-5 w-5" />,
    color: 'text-blue-600 dark:text-blue-400',
    items: [
      { id: 'doc-1', text: 'Admit Card / Hall Ticket (2 copies)', checked: false },
      { id: 'doc-2', text: 'Student ID Card / College ID', checked: false },
      { id: 'doc-3', text: 'Valid Photo ID (Aadhar, PAN, Passport)', checked: false },
      { id: 'doc-4', text: 'Passport-size photographs (2 extra)', checked: false },
      { id: 'doc-5', text: 'ICSI Registration Proof', checked: false },
      { id: 'doc-6', text: 'Exam schedule printout', checked: false },
    ],
  },
  {
    id: 'stationery',
    title: 'Stationery & Items',
    icon: <Pen className="h-5 w-5" />,
    color: 'text-emerald-600 dark:text-emerald-400',
    items: [
      { id: 'stat-1', text: 'Black & Blue ballpoint pens (4-5 extra)', checked: false },
      { id: 'stat-2', text: 'Pencils (2), eraser, sharpener', checked: false },
      { id: 'stat-3', text: 'Scale / ruler', checked: false },
      { id: 'stat-4', text: 'Transparent water bottle', checked: false },
      { id: 'stat-5', text: 'Small transparent pouch for stationery', checked: false },
      { id: 'stat-6', text: 'Wrist watch (analog only)', checked: false },
    ],
  },
  {
    id: 'pre-exam',
    title: 'Pre-Exam Preparation',
    icon: <Clock className="h-5 w-5" />,
    color: 'text-amber-600 dark:text-amber-400',
    items: [
      { id: 'pre-1', text: 'Sleep 7-8 hours the night before', checked: false },
      { id: 'pre-2', text: 'Review key topics and formulas', checked: false },
      { id: 'pre-3', text: 'Keep clothes & accessories ready', checked: false },
      { id: 'pre-4', text: 'Plan travel route & transportation', checked: false },
      { id: 'pre-5', text: 'Set multiple alarms for exam morning', checked: false },
      { id: 'pre-6', text: 'Eat a light, healthy breakfast', checked: false },
      { id: 'pre-7', text: 'Meditate or do light breathing exercises', checked: false },
    ],
  },
  {
    id: 'time-mgmt',
    title: 'Time Management Tips',
    icon: <Lightbulb className="h-5 w-5" />,
    color: 'text-purple-600 dark:text-purple-400',
    items: [
      { id: 'tm-1', text: 'Read all questions first (5 min)', checked: false },
      { id: 'tm-2', text: 'Start with confident/easy questions', checked: false },
      { id: 'tm-3', text: 'Allocate time per question beforehand', checked: false },
      { id: 'tm-4', text: 'Keep last 15 min for revision', checked: false },
      { id: 'tm-5', text: 'Don\'t spend more than 8 min per question', checked: false },
      { id: 'tm-6', text: 'Attempt all compulsory questions', checked: false },
    ],
  },
  {
    id: 'post-exam',
    title: 'Post-Exam Actions',
    icon: <GraduationCap className="h-5 w-5" />,
    color: 'text-rose-600 dark:text-rose-400',
    items: [
      { id: 'post-1', text: 'Don\'t discuss answers immediately', checked: false },
      { id: 'post-2', text: 'Keep admit card safe for future reference', checked: false },
      { id: 'post-3', text: 'Rest and recharge for next exam', checked: false },
      { id: 'post-4', text: 'Review topics for next paper if applicable', checked: false },
      { id: 'post-5', text: 'Celebrate your effort! 🎉', checked: false },
    ],
  },
]

function loadChecklistData(): ChecklistSection[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const saved: Record<string, boolean> = JSON.parse(data)
      return INITIAL_SECTIONS.map((section) => ({
        ...section,
        items: section.items.map((item) => ({
          ...item,
          checked: saved[item.id] || false,
        })),
      }))
    }
  } catch {
    // ignore
  }
  return INITIAL_SECTIONS
}

function saveChecklistData(sections: ChecklistSection[]) {
  try {
    const map: Record<string, boolean> = {}
    sections.forEach((s) => {
      s.items.forEach((item) => {
        map[item.id] = item.checked
      })
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    // ignore
  }
}

export default function ExamDayChecklist() {
  const [sections, setSections] = useState<ChecklistSection[]>(() => {
    if (typeof window === 'undefined') return INITIAL_SECTIONS
    return loadChecklistData()
  })
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') return new Set<string>()
    return new Set(INITIAL_SECTIONS.map((s) => s.id))
  })

  const allItems = useMemo(() => sections.flatMap((s) => s.items), [sections])
  const totalItems = allItems.length
  const checkedItems = allItems.filter((i) => i.checked).length
  const overallPercent = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0
  const isComplete = checkedItems === totalItems && totalItems > 0

  const toggleItem = useCallback((itemId: string) => {
    setSections((prev) => {
      const updated = prev.map((s) => ({
        ...s,
        items: s.items.map((item) =>
          item.id === itemId ? { ...item, checked: !item.checked } : item
        ),
      }))
      saveChecklistData(updated)
      return updated
    })
  }, [])

  const toggleSection = useCallback((sectionId: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(sectionId)) {
        next.delete(sectionId)
      } else {
        next.add(sectionId)
      }
      return next
    })
  }, [])

  const resetAll = useCallback(() => {
    setSections(INITIAL_SECTIONS)
    saveChecklistData(INITIAL_SECTIONS)
    toast.success('Checklist reset!')
  }, [])

  const checkAll = useCallback(() => {
    const allChecked = sections.map((s) => ({
      ...s,
      items: s.items.map((item) => ({ ...item, checked: true })),
    }))
    setSections(allChecked)
    saveChecklistData(allChecked)
    toast.success('All items checked! You\'re fully prepared! 🎯')
  }, [sections])

  useEffect(() => {
    if (isComplete) {
      toast.success('🎉 All checklist items done! You are 100% ready for your exam!', {
        duration: 5000,
      })
    }
  }, [isComplete])

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"
          >
            <ClipboardCheck className="h-7 w-7 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Exam Day Checklist
          </h2>
          <p className="mt-2 text-muted-foreground">
            Make sure you&apos;re fully prepared. Check off each item before your exam.
          </p>
        </div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8"
        >
          <Card className={`border-2 transition-all ${isComplete ? 'border-emerald-400 bg-gradient-to-br from-emerald-50/50 to-emerald-50/20 dark:from-emerald-950/20 dark:to-emerald-950/10' : 'border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5'}`}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isComplete ? (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500">
                      <Star className="h-5 w-5 text-white" />
                    </div>
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                  )}
                  <div>
                    <p className="text-lg font-bold text-foreground">
                      {checkedItems}/{totalItems} Items
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isComplete ? 'You\'re fully prepared! 🎉' : 'Keep going, you\'re doing great!'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-2xl font-extrabold ${isComplete ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground'}`}>
                    {overallPercent}%
                  </span>
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${overallPercent}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full ${isComplete ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' : 'bg-gradient-to-r from-primary to-emerald-500'}`}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Checklist Sections */}
        <div className="mt-6 space-y-4">
          {sections.map((section, sIdx) => {
            const sectionChecked = section.items.filter((i) => i.checked).length
            const sectionTotal = section.items.length
            const sectionComplete = sectionChecked === sectionTotal
            const isExpanded = expandedSections.has(section.id)

            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + sIdx * 0.05 }}
              >
                <Card className={`overflow-hidden transition-all ${sectionComplete ? 'border-emerald-200 dark:border-emerald-900' : ''}`}>
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="flex w-full items-center justify-between p-4 sm:p-5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${sectionComplete ? 'bg-emerald-100 dark:bg-emerald-950/40' : 'bg-muted'}`}>
                        <span className={sectionComplete ? 'text-emerald-600 dark:text-emerald-400' : section.color}>
                          {sectionComplete ? <CheckCircle2 className="h-5 w-5" /> : section.icon}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
                        <p className="text-xs text-muted-foreground">{sectionChecked}/{sectionTotal} items</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {sectionComplete && (
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400">
                          Done
                        </Badge>
                      )}
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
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
                        <div className="border-t border-border px-4 py-3 sm:px-5">
                          <div className="space-y-2">
                            {section.items.map((item, iIdx) => (
                              <motion.label
                                key={item.id}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: iIdx * 0.02 }}
                                className="flex cursor-pointer items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
                              >
                                <Checkbox
                                  checked={item.checked}
                                  onCheckedChange={() => toggleItem(item.id)}
                                />
                                <span className={`text-sm transition-all ${
                                  item.checked
                                    ? 'text-muted-foreground line-through'
                                    : 'text-foreground'
                                }`}>
                                  {item.text}
                                </span>
                              </motion.label>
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
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={checkAll} size="sm" className="gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Check All
          </Button>
          <Button onClick={resetAll} variant="outline" size="sm" className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset All
          </Button>
        </div>

        {/* Important note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="text-xs text-muted-foreground">
              <p className="font-semibold text-amber-700 dark:text-amber-400">Important Reminder</p>
              <p className="mt-1">
                Reach the exam center at least 30 minutes early. Carry all original documents.
                Electronic items (phones, smartwatches) are usually not allowed inside the exam hall.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
