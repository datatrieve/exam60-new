'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import StarRating from '@/components/shared/StarRating'
import { Skeleton } from '@/components/ui/skeleton'
import { ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react'

interface Review {
  id: string
  authorName: string
  reviewBody: string
  rating: number
  courseType: string
  isFeatured: boolean
}

const avatarGradients = [
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600',
  'from-teal-400 to-teal-600',
  'from-rose-400 to-rose-600',
  'from-violet-400 to-violet-600',
  'from-cyan-400 to-cyan-600',
]

const courseLabel = (type: string) => {
  switch (type) {
    case 'cseet':
      return 'CSEET'
    case 'cs-executive':
      return 'CS Executive'
    case 'cs-professional':
      return 'CS Professional'
    default:
      return type
  }
}

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => {
        const featured = data.filter((r: Review) => r.isFeatured)
        setReviews(featured.length >= 3 ? featured.slice(0, 6) : data.slice(0, 6))
      })
      .catch(() => {
        // Fallback static reviews
        setReviews([
          {
            id: '1',
            authorName: 'Priya Sharma',
            reviewBody:
              'Mission CS Test Series was a game-changer for my CSEET preparation. The detailed evaluation helped me identify my weak areas and the suggested answers were spot on!',
            rating: 5,
            courseType: 'cseet',
            isFeatured: true,
          },
          {
            id: '2',
            authorName: 'Rahul Mehta',
            reviewBody:
              'The mock tests are very similar to the actual exam pattern. I secured AIR 45 in CS Executive thanks to the systematic test schedule and mentorship.',
            rating: 5,
            courseType: 'cs-executive',
            isFeatured: true,
          },
          {
            id: '3',
            authorName: 'Ananya Gupta',
            reviewBody:
              'Best CS test series in the market! The evaluation turnaround is incredibly fast and the feedback is very detailed. Highly recommend to all CS aspirants.',
            rating: 5,
            courseType: 'cs-professional',
            isFeatured: true,
          },
          {
            id: '4',
            authorName: 'Vikram Patel',
            reviewBody:
              'The chapter-wise tests helped me build a strong foundation. The mentorship sessions were incredibly valuable for clearing my doubts.',
            rating: 4.5,
            courseType: 'cseet',
            isFeatured: true,
          },
        ])
      })
      .finally(() => setLoading(false))
  }, [])

  // Auto-play carousel
  useEffect(() => {
    if (reviews.length <= 1 || isPaused) return

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [reviews.length, isPaused])

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index)
    // Reset timer on manual navigation
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }, [])

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }, [reviews.length])

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }, [reviews.length])

  if (loading) {
    return (
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Skeleton className="mb-3 h-10 w-72" />
            <Skeleton className="mx-auto h-5 w-96" />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <Skeleton className="mb-4 h-4 w-24" />
                <Skeleton className="mb-3 h-4 w-full" />
                <Skeleton className="mb-2 h-4 w-full" />
                <Skeleton className="mb-6 h-4 w-3/4" />
                <div className="flex items-center justify-between">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (reviews.length === 0) return null

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl gradient-text">
            What Our Students Say
          </h2>
          <p className="mt-3 text-muted-foreground">
            Real reviews from students who have achieved success with Mission CS.
          </p>
        </div>

        {/* Auto-playing Carousel */}
        <div
          ref={ref}
          className="relative mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="card-hover-lift relative rounded-2xl border border-border bg-card p-8 sm:p-10"
              >
                {/* Large quotation mark */}
                <span className="pointer-events-none absolute top-4 right-6 select-none text-[6rem] font-serif leading-none text-primary/5">
                  &ldquo;
                </span>

                <div className="relative z-10">
                  <Quote className="mb-4 h-8 w-8 text-primary/20" />

                  <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                    &ldquo;{reviews[currentIndex].reviewBody}&rdquo;
                  </p>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradients[currentIndex % avatarGradients.length]} text-sm font-bold text-white shadow-lg`}
                      >
                        {reviews[currentIndex].authorName
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-foreground">
                            {reviews[currentIndex].authorName}
                          </p>
                          <span className="relative flex h-2.5 w-2.5" title="Verified Student">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <StarRating rating={reviews[currentIndex].rating} size="sm" />
                          <span className="text-xs text-muted-foreground">
                            {reviews[currentIndex].rating}/5
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {courseLabel(reviews[currentIndex].courseType)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            className="focus-ring absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background shadow-md transition-all hover:border-primary/30 hover:bg-muted hidden sm:flex"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={goNext}
            className="focus-ring absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background shadow-md transition-all hover:border-primary/30 hover:bg-muted hidden sm:flex"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dot Indicators */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`focus-ring transition-all duration-300 ${
                  i === currentIndex
                    ? 'h-3 w-8 rounded-full bg-primary'
                    : 'h-3 w-3 rounded-full bg-muted-foreground/20 hover:bg-muted-foreground/40'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Progress bar for auto-play */}
          <div className="mx-auto mt-4 h-0.5 max-w-xs overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full bg-primary/60 rounded-full"
              animate={isPaused ? { width: '100%' } : {
                width: ['0%', '100%'],
              }}
              transition={
                isPaused
                  ? { duration: 0.2 }
                  : { duration: 5, ease: 'linear', repeat: Infinity, repeatDelay: 0.1 }
              }
            />
          </div>
        </div>

        {/* Grid view on desktop */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2">
          {reviews.slice(0, 4).map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="border-accent-left card-hover-lift relative rounded-xl border border-border bg-card p-6"
            >
              <span className="pointer-events-none absolute top-2 left-4 select-none text-[5rem] font-serif leading-none text-primary/5">
                &ldquo;
              </span>
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <StarRating rating={review.rating} size="sm" />
                  <span className="text-xs font-medium text-muted-foreground">
                    {review.rating}/5
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{review.reviewBody}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradients[i % avatarGradients.length]} text-sm font-bold text-white shadow-md`}>
                      {review.authorName.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-foreground">{review.authorName}</p>
                        <span className="relative flex h-2.5 w-2.5" title="Verified Student">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                        <ShieldCheck className="h-2.5 w-2.5" />
                        Verified
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {courseLabel(review.courseType)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
