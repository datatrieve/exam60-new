'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Rocket } from 'lucide-react'
import { ENROLL_URL } from '@/lib/constants'

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.1),transparent_50%)]" />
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
        </motion.div>
      </div>
    </section>
  )
}
