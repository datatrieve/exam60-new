'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle2, XCircle, RotateCcw, Brain, Share2, Copy, Check, MessageCircle } from 'lucide-react'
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

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-background px-6 py-4">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Quick Quiz</h3>
          </div>
          {!showResults && (
            <span className="text-sm text-muted-foreground">
              {currentQ + 1} of {questions.length}
            </span>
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
                className="py-4 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"
                >
                  <span className="text-3xl">
                    {score === questions.length
                      ? '🏆'
                      : score >= questions.length / 2
                        ? '🎉'
                        : '📚'}
                  </span>
                </motion.div>
                <h4 className="text-xl font-bold text-foreground">
                  {score === questions.length
                    ? 'Perfect Score!'
                    : score >= questions.length / 2
                      ? 'Great Job!'
                      : 'Keep Practicing!'}
                </h4>
                <p className="mt-2 text-lg font-semibold text-primary">
                  You got {score}/{questions.length} correct!
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {score === questions.length
                    ? 'You are well prepared for the exam!'
                    : score >= questions.length / 2
                      ? 'You have a good grasp of the concepts.'
                      : 'Review the topics and try again to improve your score.'}
                </p>
                <Button
                  onClick={handleRestart}
                  className="mt-6 gap-2 bg-primary hover:bg-primary/90"
                >
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </Button>
                <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleWhatsAppShare}
                    className="gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Share on WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyScore}
                    className="gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-primary" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Score
                      </>
                    )}
                  </Button>
                </div>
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
                        className={`focus-ring flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all ${optionStyle}`}
                        whileHover={!answered ? { scale: 1.01 } : undefined}
                        whileTap={!answered ? { scale: 0.99 } : undefined}
                        disabled={answered}
                      >
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                          answered && isCorrect
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : answered && isSelected && !isCorrect
                              ? 'border-red-500 bg-red-500 text-white'
                              : 'border-border text-muted-foreground'
                        }`}>
                          {answered && isCorrect ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : answered && isSelected && !isCorrect ? (
                            <XCircle className="h-4 w-4" />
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
                    <Button onClick={handleNext} className="w-full bg-primary hover:bg-primary/90">
                      {currentQ < questions.length - 1 ? 'Next Question' : 'See Results'}
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        {!showResults && (
          <div className="h-1 bg-muted">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-emerald-400"
              animate={{ width: `${((currentQ + (answered ? 1 : 0)) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
      </motion.div>
    </div>
  )
}
