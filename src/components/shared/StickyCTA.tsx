'use client'

import { Button } from '@/components/ui/button'
import { ENROLL_URL, SCHEDULE_URL } from '@/lib/constants'
import { useAppStore } from '@/lib/store'
import { Download, Rocket } from 'lucide-react'

export default function StickyCTA() {
  const { currentPage } = useAppStore()
  const isCoursePage = ['cseet', 'cs-executive', 'cs-professional'].includes(
    currentPage
  )

  if (!isCoursePage) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
      <div className="flex items-center gap-2 px-4 py-3">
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
    </div>
  )
}
