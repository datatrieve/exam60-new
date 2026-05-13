'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Lightbulb,
  RefreshCw,
  Sparkles,
  BookOpen,
  Target,
  Clock,
  Brain,
  TrendingUp,
  GraduationCap,
} from 'lucide-react'

interface Tip {
  text: string
  category: string
  icon: React.ElementType
}

const TIPS: Tip[] = [
  { text: 'Start with the hardest subject first when your mind is fresh. Save easier topics for revision time.', category: 'Study Strategy', icon: Brain },
  { text: 'Use the Pomodoro technique: 25 minutes of focused study followed by 5 minutes of rest. Take a longer break every 4 cycles.', category: 'Time Management', icon: Clock },
  { text: 'Practice writing answers instead of just reading. Company Secretary exams test your ability to articulate legal concepts.', category: 'Exam Prep', icon: Target },
  { text: 'Create summary notes for each chapter. Writing summaries helps retain 50% more information than passive reading.', category: 'Study Strategy', icon: BookOpen },
  { text: 'Review ICSI study material at least 3 times before the exam. Each revision makes concepts clearer and faster to recall.', category: 'Revision', icon: TrendingUp },
  { text: 'Focus on understanding concepts rather than memorizing. CS exams often test application of knowledge in practical scenarios.', category: 'Study Strategy', icon: Brain },
  { text: 'Solve previous year question papers to understand the exam pattern. This helps identify frequently asked topics.', category: 'Exam Prep', icon: Target },
  { text: 'Join a study group to discuss complex topics. Teaching others is one of the most effective ways to reinforce your own learning.', category: 'Collaboration', icon: GraduationCap },
  { text: 'The Companies Act, 2013 is the backbone of CS exams. Master its key sections, especially those related to board meetings, compliance, and governance.', category: 'Subject Focus', icon: BookOpen },
  { text: 'Stay updated with recent amendments and notifications from MCA. At least 10-15% of exam questions cover recent changes.', category: 'Current Affairs', icon: TrendingUp },
  { text: 'Practice time management during mock tests. Aim to complete 80% of the paper in 70% of the allotted time.', category: 'Exam Prep', icon: Clock },
  { text: 'For CSEET, focus equally on all 4 papers. VDI carries significant marks, so practice aptitude questions daily.', category: 'Subject Focus', icon: Target },
  { text: 'Use mnemonic devices and flowcharts for complex processes. Visual memory aids are extremely effective for law subjects.', category: 'Study Strategy', icon: Brain },
  { text: 'Take mock tests under real exam conditions — no breaks, no phone, strict timing. This builds exam temperament.', category: 'Exam Prep', icon: Target },
  { text: 'For CS Professional, elective subjects require deep understanding. Choose your elective based on your career interests and strengths.', category: 'Subject Focus', icon: GraduationCap },
  { text: 'Review your mistakes from each mock test. Create a "mistake journal" to track and avoid repeating the same errors.', category: 'Revision', icon: TrendingUp },
  { text: 'Stay hydrated and get 7-8 hours of sleep before the exam. A well-rested mind performs significantly better than a fatigued one.', category: 'Wellness', icon: Sparkles },
  { text: 'For CS Executive, Jurisprudence and Interpretation is a scoring subject if you understand the fundamental concepts well.', category: 'Subject Focus', icon: BookOpen },
  { text: 'Break large topics into smaller, manageable chunks. Study one concept at a time and test yourself before moving to the next.', category: 'Study Strategy', icon: Clock },
  { text: 'Use acronyms to remember lists and provisions. For example: "CASIC" for types of company meetings.', category: 'Study Strategy', icon: Brain },
  { text: 'Suggested answers are gold mines for learning the right way to structure exam answers. Study them carefully.', category: 'Exam Prep', icon: BookOpen },
  { text: 'Set daily and weekly study targets. Tracking progress motivates you and ensures comprehensive syllabus coverage.', category: 'Time Management', icon: Target },
  { text: 'Don\'t skip case studies. They carry 15-20 marks and test your practical understanding of the subject.', category: 'Exam Prep', icon: Target },
  { text: 'Review ICSI announcements and exposure drafts. These often form the basis of new questions in exams.', category: 'Current Affairs', icon: TrendingUp },
  { text: 'Practice handwriting and presentation skills. Neat, well-structured answers get better evaluation scores.', category: 'Exam Prep', icon: GraduationCap },
  { text: 'For Ethics subject, relate every answer to practical scenarios. Ethical reasoning is valued higher than theoretical answers.', category: 'Subject Focus', icon: Brain },
  { text: 'Create a revision timetable for the last 30 days before the exam. Allocate more time to subjects you find difficult.', category: 'Revision', icon: Clock },
  { text: 'Remember: consistency beats intensity. Studying 4 hours daily for 3 months is more effective than cramming 12 hours before the exam.', category: 'Study Strategy', icon: TrendingUp },
  { text: 'Read the question carefully before answering. Many students lose marks by misinterpreting what the examiner is asking.', category: 'Exam Prep', icon: Target },
  { text: 'Use Mission CS test series evaluations to identify your weak areas. Focus improvement efforts on topics where you scored lowest.', category: 'Improvement', icon: TrendingUp },
]

function getDayOfYear(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export default function DailyTip() {
  const [tipIndex, setTipIndex] = useState(getDayOfYear() % TIPS.length)
  const [isAnimating, setIsAnimating] = useState(false)

  const tip = useMemo(() => TIPS[tipIndex % TIPS.length], [tipIndex])
  const TipIcon = tip.icon

  const nextTip = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length)
      setIsAnimating(false)
    }, 200)
  }

  const categoryColors: Record<string, string> = {
    'Study Strategy': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    'Time Management': 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
    'Exam Prep': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300',
    'Revision': 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300',
    'Subject Focus': 'bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300',
    'Collaboration': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300',
    'Current Affairs': 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
    'Wellness': 'bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300',
    'Improvement': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Card className="border-border/60 overflow-hidden">
        <div className="bg-gradient-to-r from-amber-500/10 via-primary/5 to-emerald-500/10">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-md shadow-amber-500/20">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-foreground">Daily Study Tip</h4>
                    <Badge variant="secondary" className={`text-[10px] px-1.5 ${categoryColors[tip.category] || ''}`}>
                      {tip.category}
                    </Badge>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={tipIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: isAnimating ? 0 : 1, y: isAnimating ? -8 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm leading-relaxed text-foreground/80"
                    >
                      {tip.text}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
                onClick={nextTip}
                aria-label="Next tip"
              >
                <RefreshCw className={`h-4 w-4 transition-transform ${isAnimating ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  )
}
