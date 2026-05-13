'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Mail, Phone, MapPin, ArrowUp, Heart } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { ENROLL_URL } from '@/lib/constants'

const footerLinks = {
  courses: [
    { label: 'CSEET Test Series', page: 'cseet' as const },
    { label: 'CS Executive Test Series', page: 'cs-executive' as const },
    { label: 'CS Professional Test Series', page: 'cs-professional' as const },
  ],
  resources: [
    { label: 'Reviews', page: 'reviews' as const },
    { label: 'FAQs', page: 'faqs' as const },
    { label: 'Blog', page: 'blog' as const },
  ],
  company: [
    { label: 'About Us', page: 'home' as const },
    { label: 'Contact', page: 'home' as const },
  ],
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 8-6 4 6 4V8Z" />
      <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
    </svg>
  )
}

const socialIcons = [
  { Icon: InstagramIcon, label: 'Instagram', color: 'hover:bg-pink-500 hover:border-pink-500 hover:text-white' },
  { Icon: TwitterIcon, label: 'Twitter / X', color: 'hover:bg-gray-800 hover:border-gray-800 hover:text-white dark:hover:bg-white dark:hover:text-gray-900' },
  { Icon: LinkedinIcon, label: 'LinkedIn', color: 'hover:bg-blue-600 hover:border-blue-600 hover:text-white' },
  { Icon: YoutubeIcon, label: 'YouTube', color: 'hover:bg-red-600 hover:border-red-600 hover:text-white' },
]

export default function Footer() {
  const { navigate } = useAppStore()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-border bg-card relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 dotted-pattern pointer-events-none opacity-[0.03]" />

      {/* Newsletter Section with glass-card */}
      <div className="relative bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5">
        {/* Gradient glow at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card mx-auto max-w-2xl rounded-2xl px-6 py-8 text-center sm:px-12 sm:py-10"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10"
            >
              <Mail className="h-6 w-6 text-primary" />
            </motion.div>
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">
              Stay Ahead in Your CS Preparation
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Get study tips and exam updates delivered to your inbox
            </p>
            <form onSubmit={handleSubscribe} className="mt-6 flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-animated h-11 flex-1 rounded-lg border-border bg-background"
              />
              <Button
                type="submit"
                className={`subscribe-glow breathing h-11 rounded-lg bg-primary px-6 text-primary-foreground transition-all duration-300 ${
                  subscribed ? 'bg-emerald-500!' : 'hover:bg-primary/90'
                }`}
              >
                <motion.span
                  key={subscribed ? 'yes' : 'no'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {subscribed ? '✓ Subscribed!' : 'Subscribe'}
                </motion.span>
              </Button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Gradient divider */}
      <div className="gradient-divider" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/20">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Mission CS
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              India&apos;s #1 CS Test Series platform designed by All India
              Rankers. Trusted by 20,000+ students for their Company Secretary
              exam preparation.
            </p>
            {/* Social media icons with enhanced hover */}
            <div className="flex items-center gap-3 pt-2">
              {socialIcons.map(({ Icon, label, color }, idx) => (
                <motion.a
                  key={label}
                  href={`https://${label.toLowerCase().replace(' / ', '').replace(' ', '')}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  whileHover={{ scale: 1.15, y: -3, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:shadow-lg ${color}`}
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Courses
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.courses.map((link) => (
                <li key={link.page}>
                  <motion.button
                    onClick={() => navigate(link.page)}
                    whileHover={{ x: 3 }}
                    className="footer-link-hover text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.page}>
                  <motion.button
                    onClick={() => navigate(link.page)}
                    whileHover={{ x: 3 }}
                    className="footer-link-hover text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.24 }}
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="group flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-hover:scale-110" />
                <span>support@missioncstestseries.com</span>
              </li>
              <li className="group flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-hover:scale-110" />
                <span>+91 98765 43210</span>
              </li>
              <li className="group flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-hover:scale-110" />
                <span>India</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Mission CS Test Series. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              Made with <Heart className="h-3.5 w-3.5 text-red-500" /> in India 🇮🇳
            </span>
            <a
              href={ENROLL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="sm"
                className="btn-shine bg-primary text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/20"
              >
                Enroll Now
              </Button>
            </a>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="back-to-top-float flex items-center gap-1.5 text-sm text-muted-foreground"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
              Back to top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
