'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { GraduationCap, Menu, X, Shield, Sun, Moon, MessageCircle } from 'lucide-react'
import NotificationBell from '@/components/shared/NotificationBell'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { useAppStore, type Page } from '@/lib/store'
import { useTheme } from 'next-themes'

const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'CSEET', page: 'cseet' },
  { label: 'CS Executive', page: 'cs-executive' },
  { label: 'CS Professional', page: 'cs-professional' },
  { label: 'Reviews', page: 'reviews' },
  { label: 'FAQs', page: 'faqs' },
  { label: 'Blog', page: 'blog' },
]

export default function Header() {
  const { currentPage, navigate } = useAppStore()
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  const handleNav = (page: Page) => {
    navigate(page)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
          aria-label="Mission CS Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Mission CS
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNav(link.page)}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                currentPage === link.page
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('admin')}
            className="ml-2 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Admin Panel"
          >
            <Shield className="h-4 w-4" />
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <NotificationBell />
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="relative rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Toggle dark mode"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
          </button>
          <a
            href="https://missioncstestseries.com/cstestseriesschedule"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              Download Schedule
            </Button>
          </a>
          <a
            href="https://missioncstestseries.com/login"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Enroll Now
            </Button>
          </a>
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle menu">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="flex items-center gap-2 px-2 pt-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <span className="font-bold">Mission CS</span>
              </SheetTitle>
              <motion.nav
                className="mt-8 flex flex-col gap-1 px-2"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_event, info) => {
                  if (info.offset.x > 100) {
                    setOpen(false)
                  }
                }}
              >
                {navLinks.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => handleNav(link.page)}
                    className={`rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      currentPage === link.page
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <div className="my-4 border-t border-border" />
                <button
                  onClick={() => handleNav('admin')}
                  className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Admin Panel
                  </span>
                </button>
                <a
                  href="https://wa.me/919876543210?text=Hi%20Mission%20CS!%20I'm%20interested%20in%20your%20test%20series."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/20"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </span>
                </a>
                <div className="my-4 border-t border-border" />
                <a
                  href="https://missioncstestseries.com/cstestseriesschedule"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="outline" className="w-full">
                    Download Schedule
                  </Button>
                </a>
                <a
                  href="https://missioncstestseries.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block"
                >
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Enroll Now
                  </Button>
                </a>
              </motion.nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
