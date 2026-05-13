'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react'
import { ENROLL_URL } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

const testimonials = [
  { name: 'Priya S.', text: 'Cleared CSEET in first attempt!', course: 'CSEET' },
  { name: 'Rahul M.', text: 'Secured AIR 45 in CS Executive', course: 'CS Executive' },
  { name: 'Ananya G.', text: 'Best test series for CS Pro!', course: 'CS Professional' },
]

export default function HeroSection() {
  const { navigate } = useAppStore()

  return (
    <section className="aurora-effect relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Aurora mesh layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-blob absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-[100px]" />
        <div className="animate-blob animation-delay-2000 absolute top-1/4 -right-24 h-80 w-80 rounded-full bg-amber-400/15 blur-[100px]" />
        <div className="animate-blob animation-delay-4000 absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-teal-400/15 blur-[100px]" />
      </div>

      {/* Dotted pattern overlay */}
      <div className="dotted-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            {/* Enhanced badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-600 px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 animate-[ring-pulse_3s_ease-in-out_infinite]">
                <Sparkles className="h-3.5 w-3.5 fill-primary-foreground" />
                Trusted by 20,000+ CS Aspirants
              </span>
            </motion.div>

            {/* Larger, gradient H1 with text shadow */}
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-gradient text-shadow-primary">
                Prepare with India&apos;s
              </span>
              <br />
              <span className="text-foreground">
                {' '}#1 CS Test Series
              </span>
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Designed by All India Rankers. Trusted by 20,000+ students.
              Comprehensive mock tests with detailed evaluation for CSEET, CS
              Executive, and CS Professional exams.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={ENROLL_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="micro-interaction btn-shine gap-2 bg-primary px-8 text-base shadow-lg shadow-primary/25 transition-shadow hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                >
                  Start Preparation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="micro-interaction px-8 text-base"
                onClick={() => navigate('reviews')}
              >
                View Reviews
              </Button>
            </div>

            {/* More prominent ranker avatars */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-3">
                {[
                  { initials: 'AR', gradient: 'from-emerald-400 to-emerald-600' },
                  { initials: 'RK', gradient: 'from-amber-400 to-amber-600' },
                  { initials: 'PS', gradient: 'from-rose-400 to-rose-600' },
                  { initials: 'VM', gradient: 'from-teal-400 to-teal-600' },
                ].map((avatar, i) => (
                  <div
                    key={i}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-gradient-to-br ${avatar.gradient} text-xs font-bold text-white shadow-md animate-ring-pulse`}
                    style={{ animationDelay: `${i * 0.5}s` }}
                  >
                    {avatar.initials}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  AIR 8 & 9 Rankers
                </p>
                <p className="text-xs text-muted-foreground">
                  Behind our test design
                </p>
              </div>
            </div>

            {/* Testimonial marquee with fade edges */}
            <div className="marquee-fade-edges relative mt-8 overflow-hidden rounded-xl border border-border/50 bg-card/50 py-3 backdrop-blur-sm">
              <div className="flex animate-marquee gap-6 whitespace-nowrap">
                {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, i) => (
                  <div key={i} className="inline-flex items-center gap-3 px-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-600 text-[10px] font-bold text-primary-foreground">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="inline-flex flex-col">
                      <span className="text-xs font-semibold text-foreground">{t.name}</span>
                      <span className="text-[11px] text-muted-foreground">{t.text}</span>
                    </div>
                    <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                      {t.course}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl lg:max-w-none">
              <Image
                src="/images/hero.png"
                alt="Mission CS Test Series - India's #1 CS Exam Preparation Platform"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />

            {/* Floating badge near hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, type: 'spring', stiffness: 200 }}
              className="float-badge absolute -right-2 bottom-8 z-10 rounded-xl border border-border/60 bg-card/90 px-3 py-2 shadow-lg backdrop-blur-sm sm:-right-4 sm:bottom-12 sm:px-4 sm:py-2.5"
            >
              <div className="flex items-center gap-2">
                <div className="glow-dot" />
                <div>
                  <p className="text-xs font-bold text-foreground sm:text-sm">20,000+</p>
                  <p className="text-[10px] text-muted-foreground">Students Enrolled</p>
                </div>
              </div>
            </motion.div>

            {/* Second floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0, type: 'spring', stiffness: 200 }}
              className="float-badge absolute -left-2 top-8 z-10 rounded-xl border border-border/60 bg-card/90 px-3 py-2 shadow-lg backdrop-blur-sm sm:-left-4 sm:top-6 sm:px-4 sm:py-2.5"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400/20">
                  <Sparkles className="h-3 w-3 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">4.9/5</p>
                  <p className="text-[10px] text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="scroll-indicator mt-8 flex flex-col items-center gap-1 text-muted-foreground"
        >
          <span className="text-xs font-medium">Scroll to explore</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </div>
    </section>
  )
}
