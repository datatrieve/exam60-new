'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play } from 'lucide-react'
import { ENROLL_URL } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

export default function HeroSection() {
  const { navigate } = useAppStore()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Play className="h-3.5 w-3.5 fill-primary" />
              Trusted by 20,000+ CS Aspirants
            </div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Prepare with India&apos;s{' '}
              <span className="text-primary">#1 CS Test Series</span>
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
                  className="gap-2 bg-primary px-8 text-base hover:bg-primary/90"
                >
                  Start Preparation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="px-8 text-base"
                onClick={() => navigate('reviews')}
              >
                View Reviews
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-2">
                {[
                  'bg-emerald-400',
                  'bg-amber-400',
                  'bg-rose-400',
                  'bg-sky-400',
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-background ${bg} text-xs font-bold text-white`}
                  >
                    {['AR', 'RK', 'PS', 'VM'][i]}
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
                className="object-cover"
                priority
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
