'use client'

import { Button } from '@/components/ui/button'
import { ENROLL_URL, SCHEDULE_URL } from '@/lib/constants'
import { useAppStore } from '@/lib/store'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Rocket, MessageCircle } from 'lucide-react'

export default function StickyCTA() {
  const { currentPage } = useAppStore()
  const visiblePages: Array<string> = ['cseet', 'cs-executive', 'cs-professional', 'home']
  const isVisible = visiblePages.includes(currentPage)

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.5 }}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-md lg:hidden"
      >
        <div className="flex items-center gap-2 px-3 py-3">
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="shrink-0">
            <Button variant="outline" className="w-full gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </Button>
          </a>
          <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button variant="outline" className="w-full gap-2">
              <Download className="h-4 w-4" />
              Schedule
            </Button>
          </a>
          <a href={ENROLL_URL} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
              <Rocket className="h-4 w-4" />
              Enroll Now
            </Button>
          </a>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
