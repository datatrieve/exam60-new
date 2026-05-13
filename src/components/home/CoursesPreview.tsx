'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { COURSES } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

const courseBadges: Record<string, { label: string; variant: 'popular' | 'new' }> = {
  'cseet': { label: 'Popular', variant: 'popular' },
  'cs-executive': { label: 'Popular', variant: 'popular' },
  'cs-professional': { label: 'New', variant: 'new' },
}

export default function CoursesPreview() {
  const { navigate } = useAppStore()
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())

  return (
    <section className="bg-muted/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Courses
          </h2>
          <p className="mt-3 text-muted-foreground">
            Comprehensive test series for every level of the Company Secretary
            examination.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {COURSES.map((course, i) => {
            const badge = courseBadges[course.slug]
            const isLoaded = loadedImages.has(course.slug)
            return (
              <motion.div
                key={course.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:scale-105 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* Shimmer placeholder */}
                  {!isLoaded && (
                    <div className="absolute inset-0 animate-shimmer-bg" />
                  )}
                  <Image
                    src={course.heroImage}
                    alt={course.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-all duration-500 group-hover:scale-110 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => setLoadedImages(prev => new Set(prev).add(course.slug))}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* Badge (Popular / New) */}
                  {badge && (
                    <div className="absolute top-3 right-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md ${
                        badge.variant === 'popular'
                          ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                          : 'bg-gradient-to-r from-primary to-emerald-500'
                      }`}>
                        {badge.label}
                      </span>
                    </div>
                  )}

                  {/* Price tag overlay */}
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-foreground shadow-sm backdrop-blur-sm">
                      Starting at ₹{course.plans[0].price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      ₹{course.plans[0].price}
                      <span className="text-sm font-normal text-muted-foreground">
                        {' '}
                        onwards
                      </span>
                    </span>
                    <Button
                      variant="ghost"
                      className="gap-1 text-primary hover:text-primary/80 hover:bg-primary/10"
                      onClick={() => navigate(course.page)}
                    >
                      Explore
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
