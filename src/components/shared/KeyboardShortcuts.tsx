'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { useAppStore } from '@/lib/store'
import { useTheme } from 'next-themes'
import { Home, BookOpen, Star, HelpCircle, Shield, Sun, Moon, Search, Keyboard } from 'lucide-react'

const shortcuts = [
  { key: 'H', label: 'Home', icon: Home, action: 'home' as const },
  { key: 'B', label: 'Blog', icon: BookOpen, action: 'blog' as const },
  { key: 'R', label: 'Reviews', icon: Star, action: 'reviews' as const },
  { key: 'F', label: 'FAQs', icon: HelpCircle, action: 'faqs' as const },
  { key: 'A', label: 'Admin', icon: Shield, action: 'admin' as const },
  { key: 'D', label: 'Toggle Dark Mode', icon: Sun, action: 'dark-mode' as const },
  { key: '/', label: 'Focus Blog Search', icon: Search, action: 'blog-search' as const },
  { key: 'Esc', label: 'Close Modal', icon: Keyboard, action: 'escape' as const },
]

export default function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)
  const { navigate, currentPage } = useAppStore()
  const { theme, setTheme } = useTheme()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore if user is typing in an input/textarea
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur()
        }
        return
      }

      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        setOpen((prev) => !prev)
        return
      }

      if (open && e.key === 'Escape') {
        setOpen(false)
        return
      }

      switch (e.key.toLowerCase()) {
        case 'h':
          e.preventDefault()
          navigate('home')
          break
        case 'b':
          e.preventDefault()
          navigate('blog')
          break
        case 'r':
          e.preventDefault()
          navigate('reviews')
          break
        case 'f':
          e.preventDefault()
          navigate('faqs')
          break
        case 'a':
          e.preventDefault()
          navigate('admin')
          break
        case 'd':
          e.preventDefault()
          setTheme(theme === 'dark' ? 'light' : 'dark')
          break
        case '/':
          e.preventDefault()
          navigate('blog')
          setTimeout(() => {
            const input = document.querySelector<HTMLInputElement>('input[aria-label="Search blog posts"]')
            input?.focus()
          }, 200)
          break
      }
    },
    [navigate, theme, setTheme, open]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <>
      {/* Fixed ? button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary sm:right-6 sm:bottom-32"
        aria-label="Keyboard shortcuts"
        title="Press ? for shortcuts"
      >
        <Keyboard className="h-4 w-4" />
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Keyboard className="h-5 w-5 text-primary" />
              Keyboard Shortcuts
            </DialogTitle>
            <DialogDescription>
              Navigate faster using keyboard shortcuts.
            </DialogDescription>
          </DialogHeader>

          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-1 pt-2"
            >
              {shortcuts.map((shortcut) => (
                <motion.div
                  key={shortcut.key}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * shortcuts.indexOf(shortcut) }}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                >
                  <div className="flex items-center gap-3">
                    <shortcut.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      {shortcut.label}
                    </span>
                  </div>
                  <kbd className="flex h-6 min-w-6 items-center justify-center rounded-md border border-border bg-muted px-2 text-xs font-mono font-semibold text-muted-foreground">
                    {shortcut.key}
                  </kbd>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <p className="mt-2 text-center text-xs text-muted-foreground">
            Press <kbd className="mx-0.5 rounded border border-border bg-muted px-1 text-[10px] font-mono">?</kbd> to toggle this dialog
          </p>
        </DialogContent>
      </Dialog>
    </>
  )
}
