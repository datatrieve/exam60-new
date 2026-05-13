'use client'

import { useAppStore } from '@/lib/store'
import {
  BookOpen,
  Award,
  Users,
  GraduationCap,
  Clock,
  Share2,
} from 'lucide-react'

const icons = [BookOpen, Award, Users, GraduationCap]

const tocItems = [
  'What is the CS Examination?',
  'Why is Practice Important?',
  'How Mission CS Helps You Succeed',
  'Career Opportunities for Company Secretaries',
]

export default function GuideSection() {
  const { navigate } = useAppStore()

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

  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          {/* Sticky sidebar - desktop only */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-24">
              {/* Table of Contents */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {tocItems.map((item, index) => (
                    <a
                      key={item}
                      href={`#guide-section-${index}`}
                      className="block rounded-md px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                        {index + 1}
                      </span>
                      {item}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Reading Time Badge */}
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  5 min read
                </span>
              </div>

              {/* Share buttons */}
              <div className="mt-4 rounded-xl border border-border bg-card p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  <Share2 className="h-4 w-4" />
                  Share this article
                </h3>
                <div className="flex items-center gap-2">
                  {/* Twitter */}
                  <button
                    onClick={() => handleShare('twitter')}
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
                  </button>
                  {/* LinkedIn */}
                  <button
                    onClick={() => handleShare('linkedin')}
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
                  </button>
                  {/* WhatsApp */}
                  <button
                    onClick={() => handleShare('whatsapp')}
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
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            <article className="prose-custom">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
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
              </div>

              <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
                <div
                  id="guide-section-0"
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">
                        What is the CS Examination?
                      </h3>
                      <p>
                        The Company Secretary (CS) examination is conducted by
                        the Institute of Company Secretaries of India (ICSI).
                        It is one of the most prestigious professional courses in
                        India, opening doors to a rewarding career in corporate
                        governance, compliance, and secretarial services. The CS
                        course is divided into three levels:{' '}
                        <span
                          className="cursor-pointer font-medium text-primary underline decoration-primary/40 hover:decoration-primary"
                          onClick={() => navigate('cseet')}
                        >
                          CSEET Test Series
                        </span>
                        , CS Executive, and CS Professional. Each level tests
                        different competencies required for a successful career
                        as a Company Secretary.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  id="guide-section-1"
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">
                        Why is Practice Important?
                      </h3>
                      <p>
                        Success in the CS examination requires more than just
                        reading textbooks. Regular practice with Mock Tests that
                        mirror the actual exam pattern is essential. Our platform
                        provides comprehensive test series that cover every
                        chapter and module, giving you the confidence to tackle
                        any question in the exam. With detailed evaluation and
                        suggested answers, you can identify your strengths and
                        work on your weaknesses systematically.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  id="guide-section-2"
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">
                        How Mission CS Helps You Succeed
                      </h3>
                      <p>
                        Mission CS Test Series has been designed by All India
                        Rankers who have firsthand experience of cracking the CS
                        exams. Our test papers are crafted to match the
                        difficulty level and pattern of the actual ICSI
                        examinations. Whether you&apos;re preparing for the CSEET
                        Test Series,{' '}
                        <span
                          className="cursor-pointer font-medium text-primary underline decoration-primary/40 hover:decoration-primary"
                          onClick={() => navigate('cs-executive')}
                        >
                          CS Executive Test Series
                        </span>
                        , or the{' '}
                        <span
                          className="cursor-pointer font-medium text-primary underline decoration-primary/40 hover:decoration-primary"
                          onClick={() => navigate('cs-professional')}
                        >
                          CS Professional Test Series
                        </span>
                        , we have you covered with chapter-wise tests, detailed
                        evaluations within 24-48 hours, and expert mentorship.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  id="guide-section-3"
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">
                        Career Opportunities for Company Secretaries
                      </h3>
                      <p>
                        A qualified Company Secretary has excellent career
                        prospects across various sectors. CS professionals are in
                        high demand in banking, financial services, insurance,
                        and the corporate sector. They play a crucial role in
                        ensuring regulatory compliance, corporate governance, and
                        legal advisory services. Starting your CS journey with
                        the right preparation strategy is key to achieving your
                        career goals in this prestigious field.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
