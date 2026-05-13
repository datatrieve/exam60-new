'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Megaphone } from 'lucide-react'

const STORAGE_KEY = 'missioncs-announcement-dismissed'
const DISMISS_DURATION = 7 * 24 * 60 * 60 * 1000 // 7 days

const defaultMessage = '📢 New batch starting! Enroll now and get 20% off with code MISSIONCS'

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
          className="relative overflow-hidden bg-gradient-to-r from-primary to-emerald-600"
        >
          {/* Decorative shimmer */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
                'linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.15) 100%, transparent 100%)',
              ],
              backgroundPosition: ['0% 0%', '200% 0%'],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundSize: '200% 100%' }}
          />
          <div className="relative flex items-center justify-center gap-3 px-4 py-2.5 text-center">
            <Megaphone className="hidden h-4 w-4 shrink-0 text-primary-foreground/80 sm:block" />
            <p className="text-sm font-medium text-primary-foreground sm:text-base">
              {defaultMessage}
            </p>
            <button
              onClick={handleDismiss}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-primary-foreground/70 transition-colors hover:bg-primary-foreground/20 hover:text-primary-foreground"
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
