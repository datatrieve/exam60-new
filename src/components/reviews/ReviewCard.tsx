'use client'

import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import StarRating from '@/components/shared/StarRating'
import { motion } from 'framer-motion'

interface Review {
  id: string
  authorName: string
  reviewBody: string
  rating: number
  courseType: string
  datePublished: string
  isFeatured: boolean
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered =
    activeTab === 'all'
      ? reviews
      : reviews.filter((r) => r.courseType === activeTab)

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : '0'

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
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Student Reviews
        </h1>
        <p className="mt-3 text-muted-foreground">
          Hear from our students about their experience with Mission CS Test
          Series
        </p>
      </div>

      {/* Aggregate Rating */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mt-10 flex max-w-sm flex-col items-center rounded-2xl border border-border bg-card p-8"
      >
        <div className="text-6xl font-extrabold text-foreground">{avgRating}</div>
        <div className="mt-2">
          <StarRating rating={parseFloat(avgRating)} size="lg" />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Based on {reviews.length}+ reviews
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="mt-10">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mx-auto flex w-fit">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="cseet">CSEET</TabsTrigger>
            <TabsTrigger value="cs-executive">CS Executive</TabsTrigger>
            <TabsTrigger value="cs-professional">CS Professional</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-8">
            {loading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <Skeleton className="mb-4 h-4 w-24" />
                    <Skeleton className="mb-3 h-4 w-full" />
                    <Skeleton className="mb-2 h-4 w-full" />
                    <Skeleton className="mb-6 h-4 w-3/4" />
                    <Skeleton className="h-10 w-10 rounded-full" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">
                  No reviews found for this category.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((review, i) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-center justify-between">
                      <StarRating rating={review.rating} size="sm" />
                      <Badge
                        variant="secondary"
                        className="text-xs text-primary"
                      >
                        {courseLabel(review.courseType)}
                      </Badge>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                      &ldquo;{review.reviewBody}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {review.authorName
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {review.authorName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.datePublished).toLocaleDateString(
                            'en-IN',
                            {
                              month: 'short',
                              year: 'numeric',
                            }
                          )}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
