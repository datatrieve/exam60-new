'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Rocket, ShieldCheck, Headphones, RefreshCcw } from 'lucide-react'
import { ENROLL_URL } from '@/lib/constants'

const trustBadges = [
  { icon: ShieldCheck, label: 'ICSI Verified' },
  { icon: Headphones, label: '24/7 Support' },
  { icon: RefreshCcw, label: 'Money-Back Guarantee' },
]

export default function CTASection() {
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

      {/* Floating decorative shapes */}
      <motion.div
        className="absolute left-[10%] top-[20%] h-16 w-16 rounded-full bg-white/10"
        animate={{ y: [0, -15, 0], x: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[15%] left-[20%] h-6 w-6 rounded-full bg-white/10"
        animate={{ y: [0, 12, 0] }}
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
        animate={{ y: [0, -8, 0] }}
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

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Ready to Ace Your CS Exams?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Join 20,000+ students who trust Mission CS for their Company
            Secretary exam preparation. Start your journey today.
          </p>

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
                className="gap-2 bg-primary-foreground px-8 text-base text-primary hover:bg-primary-foreground/90"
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
                className="border-primary-foreground/30 px-8 text-base text-primary-foreground hover:bg-primary-foreground/10"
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
            {trustBadges.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 text-primary-foreground/70"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs font-medium sm:text-sm">
                    {badge.label}
                  </span>
                </div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
