'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, X, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

const STORAGE_KEY = 'missioncs-newsletter-dismissed'
const SHOW_DELAY = 25000 // 25 seconds after page load to avoid overlap with cookie consent (2s) and social proof (12s)

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY)
    if (dismissed) return

    const timer = setTimeout(() => {
      setVisible(true)
    }, SHOW_DELAY)

    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    localStorage.setItem(STORAGE_KEY, 'true')
  }

  const handleSubscribe = async () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setSubscribing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))
    setSubscribing(false)

    toast.success('Successfully subscribed! 🎉', {
      description: 'You\'ll receive our latest CS exam tips and updates.',
    })
    setVisible(false)
    localStorage.setItem(STORAGE_KEY, 'true')
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 80, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-50 w-[340px] sm:w-[380px]"
        >
          {/* Glass morphism card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/80 p-6 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/80 dark:shadow-black/30">
            {/* Gradient accent at top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600" />

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close newsletter popup"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-4">
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25">
                <Mail className="h-6 w-6" />
              </div>

              {/* Content */}
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
                  Stay Updated!
                  <Sparkles className="h-4 w-4 text-amber-500" />
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Get CS exam tips, study guides, and exclusive offers delivered to your inbox.
                </p>
              </div>

              {/* Email input */}
              <div className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-10 w-full rounded-lg border border-border bg-background/80 px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSubscribe()
                  }}
                />
                <button
                  onClick={handleSubscribe}
                  disabled={subscribing}
                  className="h-10 w-full rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 text-sm font-semibold text-white transition-all hover:from-emerald-700 hover:to-emerald-600 hover:shadow-lg hover:shadow-emerald-500/25 disabled:opacity-60"
                >
                  {subscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>

              {/* Dismiss */}
              <button
                onClick={handleDismiss}
                className="w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                No thanks, maybe later
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
