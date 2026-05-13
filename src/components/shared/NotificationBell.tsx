'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Bell, BookOpen, Calendar, Tag, Sparkles, Users } from 'lucide-react'

interface Notification {
  id: string
  title: string
  description: string
  time: string
  icon: React.ElementType
  iconColor: string
  read: boolean
  action: { type: 'navigate' | 'scroll'; target: string }
}

const notifications: Notification[] = [
  {
    id: '1',
    title: 'New Blog Post',
    description: 'Complete Guide to CSEET 2025 preparation strategies',
    time: '2h ago',
    icon: BookOpen,
    iconColor: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
    read: false,
    action: { type: 'navigate', target: 'blog' },
  },
  {
    id: '2',
    title: 'Exam Date Announced',
    description: 'December 2025 CS exam dates have been officially announced',
    time: '1d ago',
    icon: Calendar,
    iconColor: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    read: false,
    action: { type: 'navigate', target: 'cseet' },
  },
  {
    id: '3',
    title: 'Special Discount',
    description: 'Get 20% off with code MISSIONCS — limited time offer!',
    time: '3d ago',
    icon: Tag,
    iconColor: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
    read: false,
    action: { type: 'navigate', target: 'cseet' },
  },
  {
    id: '4',
    title: 'New Test Series Launched',
    description: 'CS Professional test series is now live with 70+ tests',
    time: '5d ago',
    icon: Sparkles,
    iconColor: 'bg-primary/10 text-primary',
    read: false,
    action: { type: 'navigate', target: 'cs-professional' },
  },
  {
    id: '5',
    title: 'Milestone Reached!',
    description: '20,000+ students are now preparing with Mission CS',
    time: '1w ago',
    icon: Users,
    iconColor: 'bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400',
    read: false,
    action: { type: 'navigate', target: 'reviews' },
  },
]

const STORAGE_KEY = 'missioncs-notifications-read'

export default function NotificationBell() {
  const [readIds, setReadIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const ids: string[] = JSON.parse(raw)
        return new Set(ids)
      }
    } catch {
      // ignore
    }
    return new Set()
  })
  const unreadCount = notifications.length - readIds.size

  const markAsRead = (id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
      return next
    })
  }

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id)

    if (notification.action.type === 'navigate') {
      // Dispatch a custom navigation event
      window.dispatchEvent(
        new CustomEvent('notification-navigate', {
          detail: { page: notification.action.target },
        })
      )
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="focus-ring relative rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
        >
          {/* Bell with gentle ring animation */}
          <motion.div
            animate={
              unreadCount > 0
                ? {
                    rotate: [0, 15, -10, 15, -10, 0],
                  }
                : {}
            }
            transition={{
              duration: 0.5,
              delay: 1,
              ease: 'easeInOut',
            }}
          >
            <Bell className="h-4 w-4" />
          </motion.div>
          {/* Red dot indicator */}
          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="border-b border-border px-4 py-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <span className="text-xs font-medium text-primary">
                {unreadCount} new
              </span>
            )}
          </div>
        </div>

        <div className="max-h-[320px] overflow-y-auto">
          {notifications.map((notification, i) => {
            const isRead = readIds.has(notification.id)
            return (
              <motion.button
                key={notification.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNotificationClick(notification)}
                className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50 ${
                  !isRead ? 'bg-primary/[0.02]' : ''
                } ${i < notifications.length - 1 ? 'border-b border-border/50' : ''}`}
              >
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${notification.iconColor}`}>
                  <notification.icon className="h-3.5 w-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-medium text-foreground ${!isRead ? '' : 'font-normal'}`}>
                      {notification.title}
                    </p>
                    {!isRead && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                    {notification.description}
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground/60">
                    {notification.time}
                  </p>
                </div>
              </motion.button>
            )
          })}
        </div>

        <div className="border-t border-border px-4 py-2.5">
          <p className="text-center text-[10px] text-muted-foreground">
            Click on a notification to navigate
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}
