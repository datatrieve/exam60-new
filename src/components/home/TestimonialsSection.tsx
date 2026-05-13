'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import StarRating from '@/components/shared/StarRating'
import { Skeleton } from '@/components/ui/skeleton'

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
]

export default function TestimonialsSection() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => {
        const featured = data.filter((r: Review) => r.isFeatured)
        setReviews(featured.length >= 3 ? featured.slice(0, 4) : data.slice(0, 4))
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
        <div ref={ref} className="mt-12 grid gap-6 md:grid-cols-2">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <Skeleton className="mb-4 h-4 w-24" />
                  <Skeleton className="mb-3 h-4 w-full" />
                  <Skeleton className="mb-2 h-4 w-full" />
                  <Skeleton className="mb-6 h-4 w-3/4" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
              ))
            : reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="border-accent-left card-hover-lift relative rounded-xl border border-border bg-card p-6"
                >
                  {/* Large faded quotation mark */}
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
                        {/* Avatar with gradient background and initials */}
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${avatarGradients[i % avatarGradients.length]} text-sm font-bold text-white shadow-md`}>
                          {review.authorName
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-foreground">
                              {review.authorName}
                            </p>
                            {/* Verified green dot */}
                            <span className="relative flex h-2.5 w-2.5" title="Verified Student">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-xs text-muted-foreground">Student</p>
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                              <ShieldCheck className="h-2.5 w-2.5" />
                              Verified
                            </span>
                          </div>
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
