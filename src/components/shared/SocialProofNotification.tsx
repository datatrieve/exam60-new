'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, GraduationCap } from 'lucide-react'

const STORAGE_KEY = 'missioncs-social-proof-count'
const MAX_PER_SESSION = 3

const messages = [
  { text: 'Priya from Mumbai just enrolled in CSEET Test Series', time: '2 minutes ago' },
  { text: 'Rahul from Delhi cleared CS Executive with AIR 45!', time: '5 minutes ago' },
  { text: 'Ananya from Bangalore joined CS Professional Test Series', time: '8 minutes ago' },
  { text: 'Vikram from Chennai completed all chapter tests', time: '12 minutes ago' },
  { text: 'Sneha from Pune scored 90% in CS Executive mock', time: '15 minutes ago' },
  { text: 'Aditya from Hyderabad enrolled in Full Syllabus plan', time: '3 minutes ago' },
  { text: 'Meera from Kolkata cleared CSEET with distinction', time: '7 minutes ago' },
  { text: 'Arjun from Jaipur started CS Professional prep', time: '10 minutes ago' },
]

function getRandomInterval(): number {
  return Math.floor(Math.random() * (20000 - 15000 + 1)) + 15000 // 15-20s
}

export default function SocialProofNotification() {
  const [visible, setVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [dismissed, setDismissed] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const autoHideRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const loadState = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          const c = parseInt(stored, 10)
          if (c >= MAX_PER_SESSION) {
            setDismissed(true)
            return
          }
          setCount(c)
        }
      } catch {
        // ignore
      }
    }
    loadState()
  }, [])

  const showNext = useCallback(() => {
    if (count >= MAX_PER_SESSION) {
      setDismissed(true)
      return
    }

    setCurrentIndex(Math.floor(Math.random() * messages.length))
    setVisible(true)

    // Auto-hide after 4 seconds
    if (autoHideRef.current) clearTimeout(autoHideRef.current)
    autoHideRef.current = setTimeout(() => {
      setVisible(false)
    }, 4000)
  }, [count])

  useEffect(() => {
    if (dismissed) return

    // First show after 8s
    const firstTimeout = setTimeout(() => {
      showNext()
    }, 8000)

    return () => clearTimeout(firstTimeout)
  }, [dismissed, showNext])

  // Schedule next notification when current one hides
  useEffect(() => {
    if (!visible && count < MAX_PER_SESSION && !dismissed) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        setCount((prev) => {
          const next = prev + 1
          try {
            localStorage.setItem(STORAGE_KEY, next.toString())
          } catch {
            // ignore
          }
          return next
        })
        showNext()
      }, getRandomInterval())
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (autoHideRef.current) clearTimeout(autoHideRef.current)
    }
  }, [visible, count, dismissed, showNext])

  const handleDismiss = () => {
    setVisible(false)
    if (autoHideRef.current) clearTimeout(autoHideRef.current)
  }

  if (dismissed) return null

  return (
    <div className="fixed bottom-20 left-4 z-40 sm:bottom-6">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, x: -100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative max-w-xs rounded-xl border border-border bg-card p-4 shadow-xl shadow-primary/10 sm:max-w-sm"
          >
            <button
              onClick={handleDismiss}
              className="focus-ring absolute right-2 top-2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <GraduationCap className="h-4.5 w-4.5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm leading-snug text-foreground pr-6">
                  {messages[currentIndex].text}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {messages[currentIndex].time}
                </p>
              </div>
            </div>

            {/* Verification badge */}
            <div className="mt-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] text-muted-foreground">Verified enrollment</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
