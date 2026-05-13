'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Cookie, Settings, X } from 'lucide-react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [showCustomize, setShowCustomize] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('missioncs-cookie-consent')
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAcceptAll = () => {
    localStorage.setItem('missioncs-cookie-consent', JSON.stringify({
      accepted: true,
      date: new Date().toISOString(),
      analytics: true,
      marketing: true,
      necessary: true,
    }))
    setVisible(false)
  }

  const handleCustomize = () => {
    setShowCustomize(true)
  }

  const handleSavePreferences = () => {
    localStorage.setItem('missioncs-cookie-consent', JSON.stringify({
      accepted: true,
      date: new Date().toISOString(),
      analytics: true,
      marketing: false,
      necessary: true,
    }))
    setVisible(false)
    setShowCustomize(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-x-0 bottom-0 z-[60] p-4 sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:p-0"
        >
          {showCustomize ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-bold text-foreground">Cookie Preferences</h3>
                <button
                  onClick={() => setShowCustomize(false)}
                  className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Close cookie preferences"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Choose which cookies you want to allow. Necessary cookies are always enabled.
              </p>
              <div className="mt-4 space-y-3">
                <label className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">Necessary</p>
                    <p className="text-xs text-muted-foreground">Required for the site to function</p>
                  </div>
                  <div className="flex h-5 w-9 items-center rounded-full bg-primary text-primary-foreground">
                    <div className="ml-4.5 h-4 w-4 rounded-full bg-white" />
                  </div>
                </label>
                <label className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">Analytics</p>
                    <p className="text-xs text-muted-foreground">Help us improve the site</p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-primary" />
                </label>
                <label className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">Marketing</p>
                    <p className="text-xs text-muted-foreground">Personalized ads and content</p>
                  </div>
                  <input type="checkbox" className="h-4 w-4 accent-primary" />
                </label>
              </div>
              <div className="mt-5 flex gap-3">
                <Button
                  onClick={handleSavePreferences}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Save Preferences
                </Button>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex max-w-2xl flex-col items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-2xl sm:flex-row sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Cookie className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">
                  We use cookies to enhance your experience
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  By continuing, you agree to our cookie policy for analytics and personalized content.
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCustomize}
                  className="gap-1.5"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Customize
                </Button>
                <Button
                  size="sm"
                  onClick={handleAcceptAll}
                  className="bg-primary hover:bg-primary/90"
                >
                  Accept All
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
