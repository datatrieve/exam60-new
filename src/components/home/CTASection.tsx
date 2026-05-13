'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Rocket, ShieldCheck, Headphones, RefreshCcw } from 'lucide-react'
import { ENROLL_URL } from '@/lib/constants'

const trustBadges = [
  { icon: ShieldCheck, label: 'ICSI Verified' },
  { icon: Headphones, label: '24/7 Support' },
  { icon: RefreshCcw, label: 'Money-Back Guarantee' },
]

const tagline = "Start your journey to becoming a Company Secretary today"

function TypingText({ text, isInView }: { text: string; isInView: boolean }) {
  const [displayed, setDisplayed] = useState('')
  const indexRef = useRef(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!isInView) {
      startedRef.current = false
      return
    }

    if (startedRef.current) return
    startedRef.current = true
    indexRef.current = 0

    const update = () => {
      if (indexRef.current < text.length) {
        indexRef.current += 1
        setDisplayed(text.slice(0, indexRef.current))
      }
    }

    update()
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        update()
      } else {
        clearInterval(interval)
      }
    }, 40)

    return () => clearInterval(interval)
  }, [isInView, text])

  return (
    <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
      {displayed}
      {displayed.length < text.length && (
        <span className="typing-cursor" />
      )}
    </p>
  )
}

export default function CTASection() {
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20">
      {/* Dot pattern background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.1),transparent_50%)]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern-overlay" />

      {/* Floating decorative shapes with different animation speeds */}
      <motion.div
        className="absolute left-[10%] top-[20%] h-16 w-16 rounded-full bg-white/10"
        animate={{ y: [0, -15, 0], x: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[15%] left-[20%] h-6 w-6 rounded-full bg-white/10"
        animate={{ y: [0, 12, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[15%] top-[30%] h-10 w-10 rounded-full bg-white/10"
        animate={{ y: [0, -10, 0], x: [0, -6, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
      <motion.div
        className="absolute right-[25%] bottom-[25%] h-4 w-4 rounded-full bg-white/10"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />
      <motion.div
        className="absolute left-[40%] top-[10%] h-3 w-3 rounded-full bg-white/15"
        animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
      <motion.div
        className="absolute right-[8%] bottom-[40%] h-8 w-8 rounded-full bg-white/8"
        animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
      />
      {/* New shapes with different sizes and speeds */}
      <motion.div
        className="absolute left-[55%] top-[5%] h-2 w-2 rounded-sm bg-white/10 rotate-45"
        animate={{ y: [0, -6, 0], rotate: [45, 225, 405] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.3,
        }}
      />
      <motion.div
        className="absolute left-[70%] bottom-[8%] h-12 w-12 rounded-full bg-white/5"
        animate={{ y: [0, 10, 0], scale: [1, 1.1, 1] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2.5,
        }}
      />
      <motion.div
        className="absolute left-[30%] bottom-[10%] h-5 w-5 rounded-full bg-white/8"
        animate={{ x: [0, -5, 0], y: [0, -8, 0] }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.8,
        }}
      />

      <div ref={sectionRef} className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Ready to Ace Your CS Exams?
          </h2>

          {/* Typing effect tagline */}
          <TypingText text={tagline} isInView={isInView} />

          {/* Social proof */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mx-auto mt-3 text-sm text-primary-foreground/60"
          >
            Join 20,000+ students from 500+ cities across India
          </motion.p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={ENROLL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="focus-ring gap-2 bg-primary-foreground px-8 text-base text-primary shadow-lg shadow-black/10 transition-all duration-200 hover:bg-primary-foreground/90 hover:shadow-xl hover:-translate-y-0.5"
              >
                <Rocket className="h-5 w-5" />
                Enroll Now
              </Button>
            </a>
            <a
              href="https://missioncstestseries.com/cstestseriesschedule"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="focus-ring border-primary-foreground/30 px-8 text-base text-primary-foreground transition-all duration-200 hover:bg-primary-foreground/10 hover:-translate-y-0.5"
              >
                Download Schedule
              </Button>
            </a>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-6"
          >
            {trustBadges.map((badge, i) => {
              const Icon = badge.icon
              return (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-primary-foreground/80 transition-all duration-200 hover:bg-white/15"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs font-medium sm:text-sm">
                    {badge.label}
                  </span>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
