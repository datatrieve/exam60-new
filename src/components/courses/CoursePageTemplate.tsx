'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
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
  Copy,
  CheckCheck,
  TargetIcon,
  Zap,
  MessageSquareHeart,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import PricingCard from './PricingCard'
import FAQAccordion from '../faqs/FAQAccordion'
import ExamCountdown from '../shared/ExamCountdown'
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

const testimonials = [
  {
    name: 'Priya Sharma',
    initials: 'PS',
    rank: 'AIR 12 - CSEET',
    quote: 'The test series was incredibly accurate. My mock scores matched my actual exam score within 5 marks!',
    gradient: 'from-emerald-500 to-emerald-700',
  },
  {
    name: 'Rahul Mehta',
    initials: 'RM',
    rank: 'AIR 8 - CS Executive',
    quote: 'Detailed evaluation and suggested answers helped me understand exactly where I was going wrong. Highly recommend!',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Ananya Reddy',
    initials: 'AR',
    rank: 'CS Professional Qualified',
    quote: '24-48 hour turnaround is a game changer. I could improve before the next test. Best decision ever!',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    name: 'Vikram Patel',
    initials: 'VP',
    rank: 'AIR 15 - CS Executive',
    quote: 'Mission CS gave me the confidence to face the actual exam. The pattern matching was spot on!',
    gradient: 'from-teal-500 to-emerald-600',
  },
  {
    name: 'Sneha Gupta',
    initials: 'SG',
    rank: 'CSEET Qualified',
    quote: 'Affordable and high quality — the perfect combination for exam prep. Would recommend to everyone.',
    gradient: 'from-orange-500 to-amber-600',
  },
]

export default function CoursePageTemplate({ course }: CoursePageTemplateProps) {
  const [codeCopied, setCodeCopied] = useState(false)
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const { toast } = useToast()

  const handleCopyCode = useCallback(() => {
    navigator.clipboard.writeText('MISSIONCS').then(() => {
      setCodeCopied(true)
      toast({
        title: 'Code copied!',
        description: 'MISSIONCS has been copied to your clipboard.',
      })
      setTimeout(() => setCodeCopied(false), 2000)
    }).catch(() => {
      toast({
        title: 'Could not copy',
        description: 'Please copy the code manually: MISSIONCS',
      })
    })
  }, [toast])

  const nextTestimonial = useCallback(() => {
    setTestimonialIdx((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prevTestimonial = useCallback(() => {
    setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  return (
    <div className="pb-20 lg:pb-8">
      {/* Promo Banner with shimmer animation */}
      <div className="relative overflow-hidden bg-accent/80 py-3 text-center">
        {/* Shimmer gradient overlay */}
        <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <p className="relative text-sm font-semibold text-accent-foreground">
          🎉 Limited Time: Use code{' '}
          <span className="inline-flex items-center gap-1.5 rounded bg-white/30 px-2 py-0.5 font-mono font-bold">
            MISSIONCS
            <button
              onClick={handleCopyCode}
              className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/30 transition-colors hover:bg-white/50 focus-ring"
              aria-label="Copy coupon code"
            >
              {codeCopied ? (
                <CheckCheck className="h-3 w-3" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
            </button>
          </span>{' '}
          for exclusive discount!
        </p>
      </div>

      {/* Exam Countdown Timer */}
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="mx-auto max-w-3xl">
          <ExamCountdown />
        </div>
      </div>

      {/* Hero with aurora-effect background */}
      <section className="aurora-effect relative overflow-hidden py-12 sm:py-16">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-primary/6 blur-3xl animate-blob" />
        <div className="absolute top-1/4 -right-20 h-64 w-64 rounded-full bg-accent/8 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-primary/4 blur-3xl animate-blob animation-delay-4000" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              <h1 className="text-shadow-primary text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                <span className="gradient-text-animated">{course.title}</span>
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
                  <Button
                    size="lg"
                    className="btn-shine focus-ring gap-2 bg-primary shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                  >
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
                    className="focus-ring transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                  >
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
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-primary/10">
                <Image
                  src={course.heroImage}
                  alt={course.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features with course image on desktop */}
      <section className="relative py-16 sm:py-20">
        <div className="absolute inset-0 dotted-pattern pointer-events-none opacity-[0.03]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-shadow-primary text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What You&apos;ll Get
            </h2>
            <p className="mt-3 text-muted-foreground">
              Comprehensive features designed for your success
            </p>
          </motion.div>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-6 sm:grid-cols-2">
              {course.features.map((feature, i) => {
                const Icon = iconMap[feature.icon] || BookOpen
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="shine-effect morph-card group flex gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-md group-hover:shadow-primary/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">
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
            {/* Course image on desktop */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="sticky top-24 overflow-hidden rounded-2xl border border-border shadow-xl ring-1 ring-primary/5">
                <Image
                  src={course.heroImage}
                  alt={`${course.title} features`}
                  width={320}
                  height={480}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-primary/5 py-16 sm:py-20">
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-shadow-primary text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What Makes Us Different
            </h2>
            <p className="mt-3 text-muted-foreground">
              Why 20,000+ students trust Mission CS
            </p>
          </motion.div>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: TargetIcon,
                title: '4-5 Marks Accuracy',
                description: 'Our evaluations match ICSI standards within 4-5 marks',
                gradient: 'from-emerald-500 to-emerald-600',
              },
              {
                icon: Zap,
                title: '24-48 Hour Turnaround',
                description: 'Fastest evaluation in the industry',
                gradient: 'from-emerald-500 to-emerald-600',
              },
              {
                icon: MessageSquareHeart,
                title: 'Personalized Feedback',
                description: 'Every answer gets specific improvement suggestions',
                gradient: 'from-emerald-500 to-emerald-600',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="shine-effect morph-card group rounded-2xl border border-border bg-card p-8 text-center transition-all hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg shadow-emerald-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-emerald-500/30`}>
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing with glass-card container */}
      <section className="relative bg-muted/40 py-16 sm:py-20">
        <div className="absolute inset-0 dotted-pattern pointer-events-none opacity-[0.03]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-shadow-primary text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Choose Your Plan
            </h2>
            <p className="mt-3 text-muted-foreground">
              Select the plan that best fits your preparation needs
            </p>
          </motion.div>
          <div className="mt-12 grid gap-0 md:grid-cols-3 md:gap-8">
            {course.plans.map((plan, i) => (
              <motion.div
                key={plan.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="relative"
              >
                {/* Mobile gradient divider between cards */}
                {i > 0 && (
                  <div className="absolute -top-4 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent md:hidden" />
                )}
                <div className="py-4 first:pt-0 last:pb-0 md:p-0">
                  <PricingCard plan={plan} courseTitle={course.title} />
                </div>
              </motion.div>
            ))}
          </div>
          {/* All plans include footer */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="mt-8 text-center text-sm text-muted-foreground"
          >
            <span className="font-semibold text-foreground">All plans include:</span>{' '}
            Access till next exam &nbsp;|&nbsp; Performance Dashboard &nbsp;|&nbsp; Doubt Support
          </motion.p>
        </div>
      </section>

      {/* Horizontal scrolling testimonials bar */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary/5 via-primary/3 to-primary/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-shadow-primary text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Student Success Stories
            </h2>
            <p className="mt-3 text-muted-foreground">
              Hear from students who aced their exams with us
            </p>
          </motion.div>
        </div>

        {/* Horizontal scrolling testimonial cards */}
        <div className="mt-12 relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

          <div className="flex gap-6 overflow-x-auto px-8 pb-4 snap-x snap-mandatory scrollbar-none" style={{ scrollbarWidth: 'none' }}>
            <style>{`[style*="scrollbar-width: none"]::-webkit-scrollbar { display: none; }`}</style>
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="shine-effect morph-card min-w-[320px] max-w-[340px] flex-shrink-0 snap-start rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <Quote className="mb-3 h-6 w-6 text-primary/30" />
                <p className="text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} text-xs font-bold text-white`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-primary font-medium">{t.rank}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile carousel (fallback) */}
          <div className="mt-8 md:hidden">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <Quote className="mb-3 h-6 w-6 text-primary/30" />
                  <p className="text-sm leading-relaxed text-foreground/90">
                    &ldquo;{testimonials[testimonialIdx].quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${testimonials[testimonialIdx].gradient} text-xs font-bold text-white`}>
                      {testimonials[testimonialIdx].initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {testimonials[testimonialIdx].name}
                      </p>
                      <p className="text-xs text-primary font-medium">
                        {testimonials[testimonialIdx].rank}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Nav dots */}
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  onClick={prevTestimonial}
                  className="focus-ring flex h-8 w-8 items-center justify-center rounded-full border border-border transition-all hover:bg-muted hover:border-primary/30"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setTestimonialIdx(i)}
                      className={`focus-ring h-2 rounded-full transition-all duration-300 ${
                        i === testimonialIdx ? 'w-6 bg-primary' : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="focus-ring flex h-8 w-8 items-center justify-center rounded-full border border-border transition-all hover:bg-muted hover:border-primary/30"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ with gradient border line */}
      <section className="gradient-border-line relative bg-muted/40 py-16 sm:py-20">
        <div className="absolute inset-0 dotted-pattern pointer-events-none opacity-[0.03]" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-shadow-primary mb-8 text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <FAQAccordion courseType={course.faqCategory} />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
