'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Megaphone } from 'lucide-react'

const STORAGE_KEY = 'missioncs-announcement-dismissed'
const DISMISS_DURATION = 7 * 24 * 60 * 60 * 1000 // 7 days

const defaultMessage = 'New batch starting! Enroll now and get 20% off with code MISSIONCS'

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        if (data.dismissedAt && Date.now() - data.dismissedAt < DISMISS_DURATION) {
          return // Still within dismissal period
        }
        // Expiry passed, remove and show again
        localStorage.removeItem(STORAGE_KEY)
      }
      // Show after a brief delay for animation
      const timer = setTimeout(() => setVisible(true), 300)
      return () => clearTimeout(timer)
    } catch {
      const timer = setTimeout(() => setVisible(true), 300)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ dismissedAt: Date.now() }))
    } catch {
      // ignore
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="relative overflow-hidden border-l-4 border-l-primary/60 gradient-bg-animate bg-gradient-to-r from-primary/10 via-emerald-500/10 to-primary/10"
        >
          {/* Shine sweep effect */}
          <div className="shine-sweep absolute inset-0" />

          {/* Additional decorative shimmer */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.06) 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 50%, rgba(16,185,129,0.1) 100%, transparent 100%)',
              ],
              backgroundPosition: ['0% 0%', '200% 0%'],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundSize: '200% 100%' }}
          />

          <div className="relative flex items-center justify-center gap-3 px-4 py-2.5 text-center">
            <Megaphone className="hidden h-4 w-4 shrink-0 text-primary sm:block" />
            <p className="gradient-text text-sm font-semibold sm:text-base">
              📢 {defaultMessage}
            </p>
            <button
              onClick={handleDismiss}
              className="dismiss-rotate focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground/70 transition-colors hover:bg-primary/10 hover:text-foreground"
              aria-label="Dismiss announcement"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
