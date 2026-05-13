'use client'

import { useEffect, useState, useMemo } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
  Search,
  HelpCircle,
  BookOpen,
  Briefcase,
  Award,
  MessageCircle,
} from 'lucide-react'

interface FAQ {
  id: string
  question: string
  answer: string
  courseType: string
  order: number
}

const categoryIcons: Record<string, React.ElementType> = {
  general: HelpCircle,
  cseet: BookOpen,
  'cs-executive': Briefcase,
  'cs-professional': Award,
}

interface FAQAccordionProps {
  courseType?: string
}

export default function FAQAccordion({ courseType }: FAQAccordionProps) {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/faqs')
      .then((res) => res.json())
      .then((data) => setFaqs(data))
      .catch(() => setFaqs([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = courseType
    ? faqs.filter((f) => f.courseType === courseType)
    : faqs

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No FAQs available yet.
      </p>
    )
  }

  return (
    <Accordion type="single" collapsible className="space-y-3">
      {filtered.map((faq, idx) => {
        const Icon = categoryIcons[faq.courseType] || HelpCircle
        return (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <AccordionItem
              value={faq.id}
              className="rounded-xl border border-border bg-card px-6 transition-colors data-[state=open]:border-primary/30 data-[state=open]:shadow-sm data-[state=open]:shadow-primary/5"
            >
              <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                      {idx + 1}
                    </span>
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-[68px] text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        )
      })}
    </Accordion>
  )
}

export function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('general')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetch('/api/faqs')
      .then((res) => res.json())
      .then((data) => setFaqs(data))
      .catch(() => setFaqs([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let result =
      activeTab === 'all'
        ? faqs
        : faqs.filter((f) => f.courseType === activeTab)

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q)
      )
    }

    return result
  }, [faqs, activeTab, searchQuery])

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-muted-foreground">
          Find answers to common questions about our test series
        </p>
      </div>

      {/* Search bar */}
      <div className="relative mx-auto mt-8 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Questions count */}
      {!loading && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {filtered.length} question{filtered.length !== 1 ? 's' : ''} found
        </p>
      )}

      <div className="mt-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mx-auto flex w-fit">
            <TabsTrigger value="general" className="gap-1.5">
              <HelpCircle className="h-3.5 w-3.5" />
              General
            </TabsTrigger>
            <TabsTrigger value="cseet" className="gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              CSEET
            </TabsTrigger>
            <TabsTrigger value="cs-executive" className="gap-1.5">
              <Briefcase className="h-3.5 w-3.5" />
              CS Executive
            </TabsTrigger>
            <TabsTrigger value="cs-professional" className="gap-1.5">
              <Award className="h-3.5 w-3.5" />
              CS Professional
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-8">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-14 w-full rounded-lg" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">
                  No FAQs available for this category.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Accordion type="single" collapsible className="space-y-3">
                  {filtered.map((faq, idx) => {
                    const Icon = categoryIcons[faq.courseType] || HelpCircle
                    return (
                      <motion.div
                        key={faq.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.04 }}
                      >
                        <AccordionItem
                          value={faq.id}
                          className="rounded-xl border border-border bg-card px-6 transition-colors data-[state=open]:border-primary/30 data-[state=open]:shadow-sm data-[state=open]:shadow-primary/5"
                        >
                          <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                            <div className="flex items-center gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="flex items-start gap-2">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                                  {idx + 1}
                                </span>
                                {faq.question}
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pl-[68px] text-sm leading-relaxed text-muted-foreground">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      </motion.div>
                    )
                  })}
                </Accordion>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Can't find your answer CTA */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-16 rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-primary/10 p-8 text-center"
        >
          <MessageCircle className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-4 text-lg font-bold text-foreground">
            Can&apos;t find your answer?
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            We&apos;re here to help! Reach out to us and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </Button>
            </a>
            <a href="mailto:support@missioncstestseries.com">
              <Button variant="outline">Email Us</Button>
            </a>
          </div>
        </motion.div>
      )}
    </div>
  )
}
