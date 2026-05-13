'use client'

import { linkifyText } from '@/lib/internal-links'
import { useAppStore } from '@/lib/store'
import { BookOpen, Award, Users, GraduationCap } from 'lucide-react'

const icons = [BookOpen, Award, Users, GraduationCap]

export default function GuideSection() {
  const { navigate } = useAppStore()

  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <article className="prose-custom">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Complete Guide to CS Examination
              </h2>
              <p className="mt-3 text-muted-foreground">
                Everything you need to know about becoming a Company Secretary in
                India
              </p>
            </div>

            <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      What is the CS Examination?
                    </h3>
                    <p>
                      The Company Secretary (CS) examination is conducted by the
                      Institute of Company Secretaries of India (ICSI). It is one
                      of the most prestigious professional courses in India,
                      opening doors to a rewarding career in corporate governance,
                      compliance, and secretarial services. The CS course is
                      divided into three levels:{' '}
                      <span
                        className="cursor-pointer font-medium text-primary underline decoration-primary/40 hover:decoration-primary"
                        onClick={() => navigate('cseet')}
                      >
                        CSEET Test Series
                      </span>
                      , CS Executive, and CS Professional. Each level tests
                      different competencies required for a successful career as a
                      Company Secretary.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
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
                      provides comprehensive test series that cover every chapter
                      and module, giving you the confidence to tackle any question
                      in the exam. With detailed evaluation and suggested
                      answers, you can identify your strengths and work on your
                      weaknesses systematically.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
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
                      exams. Our test papers are crafted to match the difficulty
                      level and pattern of the actual ICSI examinations. Whether
                      you&apos;re preparing for the CSEET Test Series,{' '}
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

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Career Opportunities for Company Secretaries
                    </h3>
                    <p>
                      A qualified Company Secretary has excellent career prospects
                      across various sectors. CS professionals are in high demand
                      in banking, financial services, insurance, and the
                      corporate sector. They play a crucial role in ensuring
                      regulatory compliance, corporate governance, and legal
                      advisory services. Starting your CS journey with the right
                      preparation strategy is key to achieving your career goals
                      in this prestigious field.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
