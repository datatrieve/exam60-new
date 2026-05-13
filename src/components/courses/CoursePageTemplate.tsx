'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Check,
  BookOpen,
  Target,
  Clock,
  BarChart3,
  Users,
  FileText,
  LayoutGrid,
  Briefcase,
  FileCheck,
  GraduationCap,
  Calendar,
  Lightbulb,
  Award,
  Scale,
  TrendingUp,
} from 'lucide-react'
import PricingCard from './PricingCard'
import FAQAccordion from '../faqs/FAQAccordion'
import { type CourseData } from '@/lib/constants'

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Target,
  Clock,
  BarChart3,
  Users,
  FileText,
  LayoutGrid,
  Briefcase,
  FileCheck,
  GraduationCap,
  Calendar,
  Lightbulb,
  Award,
  Scale,
  TrendingUp,
}

interface CoursePageTemplateProps {
  course: CourseData
}

export default function CoursePageTemplate({ course }: CoursePageTemplateProps) {
  return (
    <div className="pb-20 lg:pb-8">
      {/* Promo Banner */}
      <div className="bg-accent/80 py-2.5 text-center">
        <p className="text-sm font-semibold text-accent-foreground">
          🎉 Limited Time: Use code{' '}
          <span className="rounded bg-white/30 px-1.5 py-0.5 font-mono">
            MISSIONCS
          </span>{' '}
          for exclusive discount!
        </p>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-primary/5 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <Badge variant="secondary" className="text-primary">
                {course.subtitle}
              </Badge>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {course.title}
              </h1>
              <p className="max-w-lg text-lg text-muted-foreground">
                {course.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://missioncstestseries.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
                    Enroll Now
                  </Button>
                </a>
                <a
                  href="https://missioncstestseries.com/cstestseriesschedule"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="outline">
                    Download Schedule
                  </Button>
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={course.heroImage}
                  alt={course.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What You&apos;ll Get
            </h2>
            <p className="mt-3 text-muted-foreground">
              Comprehensive features designed for your success
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {course.features.map((feature, i) => {
              const Icon = iconMap[feature.icon] || BookOpen
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Choose Your Plan
            </h2>
            <p className="mt-3 text-muted-foreground">
              Select the plan that best fits your preparation needs
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {course.plans.map((plan, i) => (
              <motion.div
                key={plan.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
              >
                <PricingCard plan={plan} courseTitle={course.title} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <FAQAccordion courseType={course.faqCategory} />
        </div>
      </section>
    </div>
  )
}
