'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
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
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (page: Page) => {
    navigate(page)
    setOpen(false)
  }

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      scrolled
        ? 'header-glass scrolled border-b border-primary/10'
        : 'border-b border-border/60 bg-background/80 backdrop-blur-md'
    }`}>
      {/* Subtle gradient line on scroll */}
      {scrolled && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent origin-center"
        />
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.button
          onClick={() => handleNav('home')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
          aria-label="Mission CS Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/20 transition-shadow hover:shadow-lg hover:shadow-primary/30">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Mission CS
          </span>
        </motion.button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = currentPage === link.page
            return (
              <motion.button
                key={link.page}
                onClick={() => handleNav(link.page)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className={`nav-link-animated relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary active'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {link.label}
                {/* Active indicator dot */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute -bottom-px left-1/2 -translate-x-1/2 h-0.5 w-5 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            )
          })}
          <motion.button
            onClick={() => handleNav('admin')}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="ml-2 rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Admin Panel"
          >
            <Shield className="h-4 w-4" />
          </motion.button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <NotificationBell />
          <motion.button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            className="relative rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Toggle dark mode"
          >
            <AnimatePresence mode="wait">
              {theme === 'dark' ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          <motion.a
            href="https://missioncstestseries.com/cstestseriesschedule"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button variant="outline" size="sm" className="transition-all duration-200 hover:shadow-sm hover:-translate-y-0.5">
              Download Schedule
            </Button>
          </motion.a>
          <motion.a
            href="https://missioncstestseries.com/login"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button size="sm" className="btn-shine bg-primary hover:bg-primary/90 transition-all duration-200 hover:shadow-md hover:shadow-primary/20 hover:-translate-y-0.5">
              Enroll Now
            </Button>
          </motion.a>
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle menu">
                <AnimatePresence mode="wait">
                  {open ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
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
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.05 } },
                }}
              >
                {navLinks.map((link) => {
                  const isActive = currentPage === link.page
                  return (
                    <motion.button
                      key={link.page}
                      onClick={() => handleNav(link.page)}
                      variants={{
                        hidden: { opacity: 0, x: 20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isActive && (
                          <motion.div
                            layoutId="mobile-active"
                            className="h-1.5 w-1.5 rounded-full bg-primary"
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                          />
                        )}
                        {link.label}
                      </span>
                    </motion.button>
                  )
                })}
                <div className="my-4 border-t border-border" />
                <motion.button
                  onClick={() => handleNav('admin')}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Admin Panel
                  </span>
                </motion.button>
                <motion.a
                  href="https://wa.me/919876543210?text=Hi%20Mission%20CS!%20I'm%20interested%20in%20your%20test%20series."
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-emerald-600 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/20"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </span>
                </motion.a>
                <div className="my-4 border-t border-border" />
                <motion.a
                  href="https://missioncstestseries.com/cstestseriesschedule"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="block"
                >
                  <Button variant="outline" className="w-full transition-all duration-200 hover:shadow-sm">
                    Download Schedule
                  </Button>
                </motion.a>
                <motion.a
                  href="https://missioncstestseries.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="mt-2 block"
                >
                  <Button className="btn-shine w-full bg-primary hover:bg-primary/90 transition-all duration-200 hover:shadow-md">
                    Enroll Now
                  </Button>
                </motion.a>
              </motion.nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
