'use client'

import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, XCircle, RotateCcw, Brain, Share2, Copy, Check, MessageCircle, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { type CourseData } from '@/lib/constants'

interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
}

const quizData: Record<string, QuizQuestion[]> = {
  cseet: [
    {
      question: 'What does CSEET stand for?',
      options: [
        'Company Secretary Executive Entrance Test',
        'Corporate Services Entrance Exam Test',
        'Company Secretary Examination Entrance Test',
        'Corporate Secretary Executive Evaluation Test',
      ],
      correctIndex: 0,
    },
    {
      question: 'CSEET is conducted by which organization?',
      options: ['ICAI', 'ICSI', 'UGC', 'AICTE'],
      correctIndex: 1,
    },
    {
      question: 'How many papers are there in CSEET?',
      options: ['2', '3', '4', '5'],
      correctIndex: 2,
    },
    {
      question: 'What is the duration of the CSEET exam?',
      options: ['60 minutes', '90 minutes', '120 minutes', '150 minutes'],
      correctIndex: 2,
    },
    {
      question: 'Which subject is NOT part of CSEET?',
      options: [
        'Business Environment and Law',
        'Business Management, Ethics and Communication',
        'Economics and Statistics',
        'Financial Accounting',
      ],
      correctIndex: 3,
    },
  ],
  'cs-executive': [
    {
      question: 'How many modules are there in the CS Executive programme?',
      options: ['4', '6', '8', '10'],
      correctIndex: 2,
    },
    {
      question: 'Which of the following is a compulsory paper in CS Executive?',
      options: [
        'Tax Laws & Practice',
        'Banking Law & Practice',
        'Insurance Law & Practice',
        'Intellectual Property Rights',
      ],
      correctIndex: 0,
    },
    {
      question: 'What is the validity period of CS Executive registration?',
      options: ['3 years', '5 years', '7 years', '10 years'],
      correctIndex: 1,
    },
    {
      question: 'A company secretary is appointed under which section of the Companies Act, 2013?',
      options: ['Section 149', 'Section 204', 'Section 203', 'Section 245'],
      correctIndex: 1,
    },
    {
      question: 'Which module covers Company Accounts & Audit Practice?',
      options: ['Module 1', 'Module 2', 'Module 3', 'Module 4'],
      correctIndex: 1,
    },
  ],
  'cs-professional': [
    {
      question: 'How many elective subjects can a student choose in CS Professional?',
      options: ['1', '2', '3', '4'],
      correctIndex: 0,
    },
    {
      question: 'Which of these is a compulsory module in CS Professional?',
      options: [
        'Governance, Risk Management, Compliances and Ethics',
        'Banking Law and Practice',
        'Intellectual Property Rights',
        'Forensic Audit',
      ],
      correctIndex: 0,
    },
    {
      question: 'What is the minimum percentage required to pass each CS Professional paper?',
      options: ['35%', '40%', '50%', '60%'],
      correctIndex: 1,
    },
    {
      question: 'Secretarial Audit is mandatory for companies with paid-up share capital of at least:',
      options: ['₹5 crore', '₹10 crore', '₹50 crore', '₹100 crore'],
      correctIndex: 2,
    },
    {
      question: 'Which act primarily governs the practice of Company Secretaries in India?',
      options: [
        'Companies Act, 2013',
        'Company Secretaries Act, 1980',
        'SEBI Act, 1992',
        'Chartered Accountants Act, 1949',
      ],
      correctIndex: 1,
    },
  ],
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

function QuizConfetti() {
  const particles = useMemo(() =>
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 200,
      y: -(60 + Math.random() * 80),
      rotation: Math.random() * 720,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 0.4,
      size: 4 + Math.random() * 6,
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
            top: '40%',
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
            duration: 1.2 + Math.random() * 0.5,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

interface QuickQuizProps {
  course: CourseData
}

export default function QuickQuiz({ course }: QuickQuizProps) {
  const questions = quizData[course.slug] || quizData.cseet
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [answered, setAnswered] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareText = `🎯 I scored ${score}/${questions.length} in the ${course.title} Quick Quiz on Mission CS Test Series!\n\n${score === questions.length ? '🏆 Perfect Score!' : score >= questions.length / 2 ? '🎉 Great Job!' : '📚 Keep Practicing!'}\n\nTest your knowledge: https://missioncstestseries.com`

  const handleWhatsAppShare = useCallback(() => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }, [shareText])

  const handleCopyScore = useCallback(() => {
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true)
      toast.success('Score copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {
      toast.error('Could not copy. Please try again.')
    })
  }, [shareText])

  const handleSelect = useCallback(
    (index: number) => {
      if (answered) return
      setSelected(index)
      setAnswered(true)
      if (index === questions[currentQ].correctIndex) {
        setScore((prev) => prev + 1)
      }
    },
    [answered, questions, currentQ]
  )

  const handleNext = useCallback(() => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setShowResults(true)
    }
  }, [currentQ, questions.length])

  const handleRestart = useCallback(() => {
    setCurrentQ(0)
    setSelected(null)
    setScore(0)
    setShowResults(false)
    setAnswered(false)
  }, [])

  const question = questions[currentQ]
  const isPerfect = showResults && score === questions.length

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-card overflow-hidden rounded-2xl border border-border shadow-sm"
      >
        {/* Header */}
        <div className="gradient-border-line relative flex items-center justify-between border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-background px-6 py-4">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Brain className="h-5 w-5 text-primary" />
            </motion.div>
            <h3 className="font-semibold text-foreground">Quick Quiz</h3>
            <Badge variant="secondary" className="hidden sm:inline-flex text-xs text-primary">
              {course.title}
            </Badge>
          </div>
          {!showResults && (
            <motion.span
              key={currentQ}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-muted-foreground tabular-nums"
            >
              {currentQ + 1} of {questions.length}
            </motion.span>
          )}
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {showResults ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative py-4 text-center"
              >
                {/* Confetti for perfect score */}
                {isPerfect && <QuizConfetti />}

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
                >
                  {isPerfect && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, delay: 0.3 }}
                      className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-white shadow-md"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </motion.div>
                  )}
                  <span className="text-4xl">
                    {score === questions.length
                      ? '🏆'
                      : score >= questions.length / 2
                        ? '🎉'
                        : '📚'}
                  </span>
                </motion.div>
                <motion.h4
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`text-xl font-bold ${isPerfect ? 'gradient-text-animated' : 'text-foreground'}`}
                >
                  {score === questions.length
                    ? 'Perfect Score!'
                    : score >= questions.length / 2
                      ? 'Great Job!'
                      : 'Keep Practicing!'}
                </motion.h4>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-2 text-lg font-semibold text-primary"
                >
                  You got {score}/{questions.length} correct!
                </motion.p>
                {/* Score bar */}
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.35 }}
                  className="mx-auto mt-4 h-3 w-48 overflow-hidden rounded-full bg-muted"
                >
                  <motion.div
                    className="h-full rounded-full progress-gradient"
                    initial={{ width: 0 }}
                    animate={{ width: `${(score / questions.length) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                  />
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  className="mt-3 text-sm text-muted-foreground"
                >
                  {score === questions.length
                    ? 'You are well prepared for the exam!'
                    : score >= questions.length / 2
                      ? 'You have a good grasp of the concepts.'
                      : 'Review the topics and try again to improve your score.'}
                </motion.p>

                {/* Action buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 space-y-3"
                >
                  <Button
                    onClick={handleRestart}
                    className="btn-shine w-full gap-2 bg-primary hover:bg-primary/90 transition-all duration-200 hover:shadow-md hover:shadow-primary/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Try Again
                  </Button>
                  <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleWhatsAppShare}
                        className="gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300 hover:shadow-sm dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950 transition-all duration-200"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Share on WhatsApp
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyScore}
                        className="gap-2 transition-all duration-200 hover:shadow-sm"
                      >
                        {copied ? (
                          <>
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 300 }}
                            >
                              <Check className="h-4 w-4 text-primary" />
                            </motion.span>
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy Score
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-lg font-semibold text-foreground">
                  {question.question}
                </p>

                <div className="mt-5 space-y-3">
                  {question.options.map((option, i) => {
                    const isCorrect = i === question.correctIndex
                    const isSelected = i === selected
                    let optionStyle = 'border-border bg-card hover:border-primary/30 hover:bg-primary/5 cursor-pointer'

                    if (answered) {
                      if (isCorrect) {
                        optionStyle = 'border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/30'
                      } else if (isSelected && !isCorrect) {
                        optionStyle = 'border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-950/30'
                      } else {
                        optionStyle = 'border-border/50 bg-muted/30 opacity-60'
                      }
                    }

                    return (
                      <motion.button
                        key={i}
                        onClick={() => handleSelect(i)}
                        className={`focus-ring ripple-effect flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${optionStyle} ${answered && isCorrect ? 'option-selected' : ''} ${answered && isSelected && !isCorrect ? 'option-selected' : ''}`}
                        whileHover={!answered ? { scale: 1.01, x: 2 } : undefined}
                        whileTap={!answered ? { scale: 0.99 } : undefined}
                        disabled={answered}
                      >
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-all duration-200 ${
                          answered && isCorrect
                            ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm shadow-emerald-200 dark:shadow-emerald-900'
                            : answered && isSelected && !isCorrect
                              ? 'border-red-500 bg-red-500 text-white shadow-sm shadow-red-200 dark:shadow-red-900'
                              : 'border-border text-muted-foreground'
                        }`}>
                          {answered && isCorrect ? (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </motion.span>
                          ) : answered && isSelected && !isCorrect ? (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                            >
                              <XCircle className="h-4 w-4" />
                            </motion.span>
                          ) : (
                            String.fromCharCode(65 + i)
                          )}
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {option}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>

                {answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5"
                  >
                    <Button
                      onClick={handleNext}
                      className="btn-shine w-full bg-primary hover:bg-primary/90 transition-all duration-200 hover:shadow-md hover:shadow-primary/20"
                    >
                      {currentQ < questions.length - 1 ? 'Next Question' : 'See Results'}
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress bar with gradient fill */}
        {!showResults && (
          <div className="h-1.5 bg-muted">
            <motion.div
              className="h-full rounded-full progress-gradient"
              animate={{ width: `${((currentQ + (answered ? 1 : 0)) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
      </motion.div>
    </div>
  )
}
