'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/lib/store'
import {
  BookOpen,
  Award,
  Users,
  GraduationCap,
  Clock,
  Share2,
  Bookmark,
} from 'lucide-react'

const steps = [
  {
    icon: BookOpen,
    title: 'What is the CS Examination?',
    id: 'guide-section-0',
    description: 'The Company Secretary (CS) examination is conducted by the Institute of Company Secretaries of India (ICSI). It is one of the most prestigious professional courses in India, opening doors to a rewarding career in corporate governance, compliance, and secretarial services.',
    link: { text: 'CSEET Test Series', page: 'cseet' as const },
    link2: null,
  },
  {
    icon: Award,
    title: 'Why is Practice Important?',
    id: 'guide-section-1',
    description: 'Success in the CS examination requires more than just reading textbooks. Regular practice with Mock Tests that mirror the actual exam pattern is essential. Our platform provides comprehensive test series that cover every chapter and module.',
    link: null,
    link2: null,
  },
  {
    icon: Users,
    title: 'How Mission CS Helps You Succeed',
    id: 'guide-section-2',
    description: 'Mission CS Test Series has been designed by All India Rankers who have firsthand experience of cracking the CS exams. Our test papers are crafted to match the difficulty level and pattern of the actual ICSI examinations.',
    link: { text: 'CS Executive Test Series', page: 'cs-executive' as const },
    link2: { text: 'CS Professional Test Series', page: 'cs-professional' as const },
  },
  {
    icon: GraduationCap,
    title: 'Career Opportunities for Company Secretaries',
    id: 'guide-section-3',
    description: 'A qualified Company Secretary has excellent career prospects across various sectors. CS professionals are in high demand in banking, financial services, insurance, and the corporate sector.',
    link: null,
    link2: null,
  },
]

const tocItems = steps.map((s) => s.title)

export default function GuideSection() {
  const { navigate } = useAppStore()
  const sectionRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [bookmarked, setBookmarked] = useState(false)

  // Track scroll progress through the guide section
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionHeight = sectionRef.current.scrollHeight - window.innerHeight
      if (rect.top <= 0 && rect.bottom >= 0) {
        const scrolled = Math.max(0, -rect.top)
        const progress = Math.min(100, Math.round((scrolled / sectionHeight) * 100))
        setScrollProgress(progress)
      } else if (rect.top > 0) {
        setScrollProgress(0)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : ''
  const shareText =
    'Complete Guide to CS Examination - Mission CS Test Series'

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(shareUrl)
    const text = encodeURIComponent(shareText)
    switch (platform) {
      case 'twitter':
        window.open(
          `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
          '_blank',
          'noopener,noreferrer'
        )
        break
      case 'linkedin':
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
          '_blank',
          'noopener,noreferrer'
        )
        break
      case 'whatsapp':
        window.open(
          `https://wa.me/?text=${text}%20${url}`,
          '_blank',
          'noopener,noreferrer'
        )
        break
    }
  }

  const toggleBookmark = () => {
    setBookmarked((prev) => !prev)
  }

  return (
    <section className="relative overflow-hidden bg-muted/30 py-16 sm:py-20">
      {/* Dotted pattern background overlay */}
      <div className="absolute inset-0 dotted-pattern pointer-events-none" />
      {/* Gradient mesh subtle */}
      <div className="absolute inset-0 gradient-mesh pointer-events-none" />

      <div ref={sectionRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Guide section scroll progress bar with gradient fill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-8 max-w-3xl"
        >
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              Guide Progress
            </span>
            <span className="font-semibold text-primary tabular-nums">{scrollProgress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <motion.div
              className="h-full rounded-full progress-gradient"
              initial={{ width: 0 }}
              animate={{ width: `${scrollProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          {/* Sticky sidebar - desktop only */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-24">
              {/* Table of Contents with glass-card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-xl p-5"
              >
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {tocItems.map((item, index) => (
                    <motion.a
                      key={item}
                      href={`#guide-section-${index}`}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.08 }}
                      className="group/toc flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-foreground/80 transition-all duration-200 hover:bg-primary/5 hover:text-primary hover:translate-x-1"
                    >
                      <span className="step-number-circle shrink-0 transition-all duration-200 group-hover/toc:shadow-md group-hover/toc:shadow-primary/20">
                        {index + 1}
                      </span>
                      <span className="leading-tight">{item}</span>
                    </motion.a>
                  ))}
                </nav>
              </motion.div>

              {/* Reading Time Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.15 }}
                className="glass-card mt-4 flex items-center gap-2 rounded-xl px-4 py-3"
              >
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  5 min read
                </span>
              </motion.div>

              {/* Share buttons with micro-interactions */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="glass-card mt-4 rounded-xl p-5"
              >
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  <Share2 className="h-4 w-4" />
                  Share this article
                </h3>
                <div className="flex items-center gap-2">
                  {/* Bookmark button */}
                  <motion.button
                    onClick={toggleBookmark}
                    whileTap={{ scale: 0.9 }}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 ${
                      bookmarked
                        ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
                        : 'bg-muted text-muted-foreground hover:bg-amber-100 hover:text-amber-600 dark:hover:bg-amber-900/30 dark:hover:text-amber-400'
                    }`}
                    aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark article'}
                  >
                    <motion.div
                      animate={bookmarked ? { scale: [1, 1.3, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
                    </motion.div>
                  </motion.button>
                  {/* Twitter */}
                  <motion.button
                    onClick={() => handleShare('twitter')}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-[#1DA1F2] hover:text-white"
                    aria-label="Share on Twitter"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </motion.button>
                  {/* LinkedIn */}
                  <motion.button
                    onClick={() => handleShare('linkedin')}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-[#0A66C2] hover:text-white"
                    aria-label="Share on LinkedIn"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </motion.button>
                  {/* WhatsApp */}
                  <motion.button
                    onClick={() => handleShare('whatsapp')}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-[#25D366] hover:text-white"
                    aria-label="Share on WhatsApp"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            <article className="prose-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-8 text-center"
              >
                <h2 className="text-shadow-primary text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Complete Guide to CS Examination
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Everything you need to know about becoming a Company
                  Secretary in India
                </p>
                {/* Reading time badge - mobile only */}
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground lg:hidden">
                  <Clock className="h-3.5 w-3.5" />
                  5 min read
                </div>
              </motion.div>

              {/* Steps with numbered indicators and connecting dotted lines */}
              <div className="relative space-y-0">
                {/* Vertical connecting dotted line - desktop only */}
                <div className="absolute left-[26px] top-8 hidden h-[calc(100%-4rem)] w-px lg:block">
                  <div className="h-full border-l-2 border-dashed border-primary/20" />
                  <motion.div
                    className="absolute top-0 left-0 w-full bg-primary"
                    initial={{ height: '0%' }}
                    animate={{ height: `${scrollProgress}%` }}
                    transition={{ duration: 0.3 }}
                    style={{
                      width: '2px',
                      background: 'linear-gradient(to bottom, var(--primary), oklch(0.65 0.17 163))',
                    }}
                  />
                </div>

                {steps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <motion.div
                      key={step.id}
                      id={step.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.45, delay: index * 0.12 }}
                    >
                      {/* Connecting dotted line - mobile only */}
                      {index > 0 && (
                        <div className="flex items-center justify-center py-4 lg:hidden">
                          <div className="h-8 w-px border-l-2 border-dashed border-primary/25" />
                        </div>
                      )}

                      <div className="glass-card morph-card group relative rounded-xl p-6 transition-all duration-300 hover:border-primary/30">
                        <div className="flex items-start gap-4">
                          {/* Step number + icon */}
                          <div className="flex flex-col items-center gap-2">
                            <motion.div
                              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 transition-all duration-300 group-hover:from-primary group-hover:to-primary group-hover:shadow-lg group-hover:shadow-primary/25"
                              whileHover={{ scale: 1.1, rotate: 3, transition: { duration: 0.2 } }}
                            >
                              <Icon className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                            </motion.div>
                            <span className="step-number-circle text-xs">
                              {index + 1}
                            </span>
                          </div>
                          <div className="flex-1">
                            <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                              {step.title}
                            </h3>
                            <p className="text-base leading-relaxed text-muted-foreground">
                              {step.description}
                              {index === 0 && (
                                <>
                                  {' '}The CS course is divided into three levels:{' '}
                                  <span
                                    className="cursor-pointer font-medium text-primary underline decoration-primary/40 transition-colors hover:decoration-primary"
                                    onClick={() => navigate(step.link?.page || 'cseet')}
                                  >
                                    {step.link?.text}
                                  </span>
                                  , CS Executive, and CS Professional. Each level tests
                                  different competencies required for a successful career
                                  as a Company Secretary.
                                </>
                              )}
                              {index === 2 && (
                                <>
                                  {' '}Whether you&apos;re preparing for the{' '}
                                  <span
                                    className="cursor-pointer font-medium text-primary underline decoration-primary/40 transition-colors hover:decoration-primary"
                                    onClick={() => navigate(step.link?.page || 'cseet')}
                                  >
                                    {step.link?.text}
                                  </span>
                                  , or the{' '}
                                  <span
                                    className="cursor-pointer font-medium text-primary underline decoration-primary/40 transition-colors hover:decoration-primary"
                                    onClick={() => navigate(step.link2?.page || 'cs-professional')}
                                  >
                                    {step.link2?.text}
                                  </span>
                                  , we have you covered with chapter-wise tests, detailed
                                  evaluations within 24-48 hours, and expert mentorship.
                                </>
                              )}
                              {index === 1 && (
                                <>
                                  {' '}With detailed evaluation and suggested answers, you can identify your strengths and
                                  work on your weaknesses systematically.
                                </>
                              )}
                              {index === 3 && (
                                <>
                                  {' '}They play a crucial role in ensuring regulatory compliance, corporate governance, and
                                  legal advisory services. Starting your CS journey with the right preparation strategy is key to achieving your career goals.
                                </>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
