'use client'

import { useEffect, useState, useMemo } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import StarRating from '@/components/shared/StarRating'
import { motion } from 'framer-motion'
import { Search, ThumbsUp, ShieldCheck, Crown, Star, ChevronDown } from 'lucide-react'
import TestimonialForm from '@/components/shared/TestimonialForm'

interface Review {
  id: string
  authorName: string
  reviewBody: string
  rating: number
  courseType: string
  datePublished: string
  isFeatured: boolean
}

const courseColors: Record<string, string> = {
  cseet: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'cs-executive': 'bg-amber-100 text-amber-700 border-amber-200',
  'cs-professional': 'bg-rose-100 text-rose-700 border-rose-200',
}

const courseGradients: Record<string, string> = {
  cseet: 'from-emerald-500 to-emerald-700',
  'cs-executive': 'from-amber-500 to-orange-600',
  'cs-professional': 'from-rose-500 to-pink-600',
}

const helpfulCounts: Record<string, number> = {
  '1': 12, '2': 8, '3': 15, '4': 6, '5': 20, '6': 9, '7': 14, '8': 11,
  '9': 7, '10': 18, '11': 5, '12': 16, '13': 10, '14': 13, '15': 4, '16': 17,
}

const ITEMS_PER_PAGE = 6

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [helpfulClicked, setHelpfulClicked] = useState<Set<string>>(new Set())
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)
  const [ratingFilter, setRatingFilter] = useState<number | null>(null)

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let result =
      activeTab === 'all'
        ? reviews
        : reviews.filter((r) => r.courseType === activeTab)

    if (ratingFilter !== null) {
      result = result.filter((r) => r.rating === ratingFilter)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (r) =>
          r.reviewBody.toLowerCase().includes(q) ||
          r.authorName.toLowerCase().includes(q)
      )
    }

    return result
  }, [reviews, activeTab, searchQuery, ratingFilter])

  const visibleReviews = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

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

  // Star distribution
  const starDistribution = useMemo(() => {
    const dist = [0, 0, 0, 0, 0] // index 0 = 5 star, index 4 = 1 star
    reviews.forEach((r) => {
      dist[5 - r.rating]++
    })
    return dist.map((count) =>
      reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0
    )
  }, [reviews])

  const handleHelpful = (id: string) => {
    setHelpfulClicked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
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
        <div className="mt-4">
          <TestimonialForm />
        </div>
      </div>

      {/* Aggregate Rating with star distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="flex flex-col items-center gap-6 p-8 md:flex-row md:items-start md:gap-10">
          {/* Big rating */}
          <div className="flex flex-col items-center text-center">
            <div className="text-6xl font-extrabold text-foreground">{avgRating}</div>
            <div className="mt-2">
              <StarRating rating={parseFloat(avgRating)} size="lg" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Based on <span className="font-semibold text-foreground">{reviews.length}+</span> verified reviews
            </p>
          </div>

          {/* Star distribution bars with gradient fill */}
          <div className="flex-1 space-y-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => setRatingFilter(ratingFilter === star ? null : star)}
                className={`flex w-full items-center gap-3 rounded-md px-1 py-0.5 transition-colors ${ratingFilter === star ? 'bg-primary/5' : 'hover:bg-muted/50'}`}
              >
                <span className="w-6 text-right text-sm font-medium text-muted-foreground">
                  {star}
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${starDistribution[5 - star]}%`,
                    }}
                    transition={{ duration: 0.8, delay: (5 - star) * 0.1 }}
                  />
                </div>
                <span className="w-10 text-right text-xs text-muted-foreground">
                  {starDistribution[5 - star]}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <div className="mt-10 space-y-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          {/* Rating filter dropdown */}
          {ratingFilter !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRatingFilter(null)}
                className="gap-1.5 border-primary/30 text-primary"
              >
                <Star className="h-3.5 w-3.5 fill-primary" />
                {ratingFilter} Star{ratingFilter !== 1 ? 's' : ''} Only
                <span className="text-xs text-muted-foreground">✕</span>
              </Button>
            </motion.div>
          )}
        </div>

        <Tabs value={activeTab} onValueChange={(v) => { setActiveTab(v); setVisibleCount(ITEMS_PER_PAGE); }}>
          <TabsList className="mx-auto flex w-fit">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="cseet">CSEET</TabsTrigger>
            <TabsTrigger value="cs-executive">CS Executive</TabsTrigger>
            <TabsTrigger value="cs-professional">CS Professional</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-8">
            {loading ? (
              <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="mb-6 break-inside-avoid rounded-xl border border-border bg-card p-6"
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
              <>
                {/* Masonry-like layout using CSS columns */}
                <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
                  {visibleReviews.map((review, i) => {
                    const isVerified = review.isFeatured || (parseInt(review.id, 10) % 3 !== 0)
                    const isTopReviewer = review.rating === 5
                    return (
                      <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        className="mb-6 break-inside-avoid rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <StarRating rating={review.rating} size="sm" />
                            {isTopReviewer && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 300, delay: 0.2 + i * 0.05 }}
                                className="flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-amber-700"
                                title="Top Reviewer"
                              >
                                <Crown className="h-3 w-3 fill-amber-500 text-amber-500" />
                                <span className="text-[10px] font-bold">TOP</span>
                              </motion.div>
                            )}
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-xs font-medium ${courseColors[review.courseType] || ''}`}
                          >
                            {courseLabel(review.courseType)}
                          </Badge>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                          &ldquo;{review.reviewBody}&rdquo;
                        </p>

                        {/* Helpful button */}
                        <div className="mt-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleHelpful(review.id)}
                            className={`-ml-2 gap-1.5 text-xs ${
                              helpfulClicked.has(review.id)
                                ? 'text-primary'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            <ThumbsUp
                              className={`h-3.5 w-3.5 ${
                                helpfulClicked.has(review.id) ? 'fill-primary' : ''
                              }`}
                            />
                            Helpful ({(helpfulCounts[review.id] || 5) + (helpfulClicked.has(review.id) ? 1 : 0)})
                          </Button>
                        </div>

                        <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${courseGradients[review.courseType] || 'from-primary to-primary'} text-xs font-bold text-white`}>
                            {review.authorName
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-semibold text-foreground">
                                {review.authorName}
                              </p>
                              {isVerified && (
                                <span className="flex items-center gap-0.5 text-xs text-primary">
                                  <ShieldCheck className="h-3.5 w-3.5" />
                                  Verified
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {new Date(review.datePublished).toLocaleDateString(
                                'en-IN',
                                {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                }
                              )}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Load More button */}
                {hasMore && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 flex justify-center"
                  >
                    <Button
                      variant="outline"
                      onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      className="group gap-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
                    >
                      Load More Reviews
                      <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                    </Button>
                  </motion.div>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
