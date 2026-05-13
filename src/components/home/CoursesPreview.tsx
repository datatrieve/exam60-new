'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { COURSES } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

export default function CoursesPreview() {
  const { navigate } = useAppStore()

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
          {COURSES.map((course, i) => (
            <motion.div
              key={course.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.12 }}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={course.heroImage}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {course.subtitle}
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
          ))}
        </div>
      </div>
    </section>
  )
}
