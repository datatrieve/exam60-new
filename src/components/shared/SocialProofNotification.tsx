'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const STORAGE_KEY = 'missioncs-social-proof-count'
const MAX_PER_SESSION = 3

const messages = [
  { name: 'Priya', city: 'Mumbai', text: 'just enrolled in CSEET Test Series', time: '2 minutes ago' },
  { name: 'Rahul', city: 'Delhi', text: 'cleared CS Executive with AIR 45!', time: '5 minutes ago' },
  { name: 'Ananya', city: 'Bangalore', text: 'joined CS Professional Test Series', time: '8 minutes ago' },
  { name: 'Vikram', city: 'Chennai', text: 'completed all chapter tests', time: '12 minutes ago' },
  { name: 'Sneha', city: 'Pune', text: 'scored 90% in CS Executive mock', time: '15 minutes ago' },
  { name: 'Aditya', city: 'Hyderabad', text: 'enrolled in Full Syllabus plan', time: '3 minutes ago' },
  { name: 'Meera', city: 'Kolkata', text: 'cleared CSEET with distinction', time: '7 minutes ago' },
  { name: 'Arjun', city: 'Jaipur', text: 'started CS Professional prep', time: '10 minutes ago' },
]

const avatarGradients = [
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600',
  'from-rose-400 to-rose-600',
  'from-teal-400 to-teal-600',
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

function getRandomInterval(): number {
  return Math.floor(Math.random() * (20000 - 15000 + 1)) + 15000 // 15-20s
}

export default function SocialProofNotification() {
  const [visible, setVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [dismissed, setDismissed] = useState(false)
  const [showTyping, setShowTyping] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [countdownProgress, setCountdownProgress] = useState(100)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const autoHideRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const currentMessage = messages[currentIndex]
  const avatarGradient = avatarGradients[currentIndex % avatarGradients.length]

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

  const startCountdown = useCallback(() => {
    setCountdownProgress(100)
    const startTime = Date.now()
    const duration = 4000

    if (countdownRef.current) clearInterval(countdownRef.current)
    countdownRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100)
      setCountdownProgress(remaining)
      if (remaining <= 0) {
        if (countdownRef.current) clearInterval(countdownRef.current)
      }
    }, 50)
  }, [])

  const showNext = useCallback(() => {
    if (count >= MAX_PER_SESSION) {
      setDismissed(true)
      return
    }

    const newIndex = Math.floor(Math.random() * messages.length)
    setCurrentIndex(newIndex)
    setShowTyping(true)
    setShowMessage(false)
    setCountdownProgress(100)

    // Show typing dots for 600ms then show message
    setTimeout(() => {
      setShowTyping(false)
      setShowMessage(true)
      setVisible(true)
      startCountdown()
    }, 600)

    // Auto-hide after 4 seconds
    if (autoHideRef.current) clearTimeout(autoHideRef.current)
    autoHideRef.current = setTimeout(() => {
      setVisible(false)
      setShowMessage(false)
    }, 4600)
  }, [count, startCountdown])

  useEffect(() => {
    if (dismissed) return

    // First show after 12s to avoid overlap with cookie consent (2s) and newsletter (15s)
    const firstTimeout = setTimeout(() => {
      showNext()
    }, 12000)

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
      if (countdownRef.current) clearInterval(countdownRef.current)
    }
  }, [visible, count, dismissed, showNext])

  const handleDismiss = () => {
    setVisible(false)
    setShowMessage(false)
    if (autoHideRef.current) clearTimeout(autoHideRef.current)
    if (countdownRef.current) clearInterval(countdownRef.current)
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
            className="glass notification-gradient-border relative max-w-xs rounded-xl border border-primary/10 bg-card/80 p-4 shadow-xl shadow-primary/10 sm:max-w-sm"
          >
            <button
              onClick={handleDismiss}
              className="dismiss-rotate focus-ring absolute right-2 top-2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-start gap-3">
              {/* Gradient avatar with initials */}
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradient} text-xs font-bold text-white shadow-md`}>
                {getInitials(currentMessage.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground">
                  {currentMessage.name} from {currentMessage.city}
                </p>
                {showTyping && (
                  <div className="mt-1 flex items-center gap-1">
                    <div className="typing-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}
                {showMessage && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-0.5 text-sm leading-snug text-foreground/80 pr-6"
                  >
                    {currentMessage.text}
                  </motion.p>
                )}
                {showMessage && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mt-1 text-xs text-muted-foreground"
                  >
                    {currentMessage.time}
                  </motion.p>
                )}
              </div>
            </div>

            {/* Verification badge */}
            {showMessage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-2 flex items-center gap-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-muted-foreground">Verified enrollment</span>
              </motion.div>
            )}

            {/* Countdown progress bar */}
            {showMessage && (
              <motion.div
                initial={{ scaleX: 1 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 origin-left rounded-full bg-primary/20 overflow-hidden"
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400"
                  style={{ width: `${countdownProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
