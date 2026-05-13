'use client'

import { useEffect, useState, useMemo, useCallback, useRef } from 'react'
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
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  HelpCircle,
  BookOpen,
  Briefcase,
  Award,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  X,
  Lightbulb,
} from 'lucide-react'
import { toast } from 'sonner'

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

const RECENT_SEARCHES_KEY = 'missioncs-faq-recent-searches'
const MAX_RECENT = 5

const SUGGESTED_SEARCHES = [
  'enrollment', 'test series', 'fee', 'schedule', 'mock test', 'syllabus',
]

function loadVotes(): Record<string, { up: number; down: number; userVote: 'up' | 'down' | null }> {
  try {
    return JSON.parse(localStorage.getItem('missioncs-faq-votes') || '{}')
  } catch {
    return {}
  }
}

function saveVotes(votes: Record<string, { up: number; down: number; userVote: 'up' | 'down' | null }>) {
  try {
    localStorage.setItem('missioncs-faq-votes', JSON.stringify(votes))
  } catch {
    // ignore
  }
}

function loadRecentSearches(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || '[]')
  } catch {
    return []
  }
}

function saveRecentSearches(searches: string[]) {
  try {
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches))
  } catch {
    // ignore
  }
}

function FAQVoteButtons({ faqId }: { faqId: string }) {
  const [voteData, setVoteData] = useState<Record<string, { up: number; down: number; userVote: 'up' | 'down' | null }>>(() => {
    if (typeof window === 'undefined') return {}
    return loadVotes()
  })

  const votes = voteData[faqId] || { up: 0, down: 0, userVote: null }

  const handleVote = useCallback(
    (type: 'up' | 'down') => {
      setVoteData((prev) => {
        const allVotes = { ...loadVotes(), ...prev }
        const current = allVotes[faqId] || { up: 0, down: 0, userVote: null }

        // Remove previous vote
        if (current.userVote) {
          current[current.userVote] = Math.max(0, current[current.userVote] - 1)
        }

        // Toggle or set new vote
        if (current.userVote === type) {
          current.userVote = null
        } else {
          current[type] = (current[type] || 0) + 1
          current.userVote = type
          toast.success(type === 'up' ? 'Thanks for your feedback!' : 'Sorry to hear that. We\'ll improve this answer.')
        }

        allVotes[faqId] = current
        saveVotes(allVotes)
        return { ...allVotes }
      })
    },
    [faqId]
  )

  const totalVotes = votes.up + votes.down

  return (
    <div className="mt-3 flex items-center gap-3 border-t border-border/50 pt-3">
      <span className="text-[11px] text-muted-foreground">Was this helpful?</span>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => handleVote('up')}
          className={`focus-ring flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${
            votes.userVote === 'up'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400'
              : 'border-border text-muted-foreground hover:border-emerald-300 hover:text-emerald-600'
          }`}
          aria-label="Helpful"
        >
          <ThumbsUp className={`h-3 w-3 ${votes.userVote === 'up' ? 'fill-current' : ''}`} />
          {votes.up > 0 && votes.up}
        </button>
        <button
          onClick={() => handleVote('down')}
          className={`focus-ring flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${
            votes.userVote === 'down'
              ? 'border-red-300 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-950/30 dark:text-red-400'
              : 'border-border text-muted-foreground hover:border-red-300 hover:text-red-600'
          }`}
          aria-label="Not helpful"
        >
          <ThumbsDown className={`h-3 w-3 ${votes.userVote === 'down' ? 'fill-current' : ''}`} />
          {votes.down > 0 && votes.down}
        </button>
      </div>
      {totalVotes > 0 && (
        <span className="text-[10px] text-muted-foreground">{totalVotes} vote{totalVotes !== 1 ? 's' : ''}</span>
      )}
    </div>
  )
}

function FAQItem({ faq, idx }: { faq: FAQ; idx: number }) {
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
          <FAQVoteButtons faqId={faq.id} />
        </AccordionContent>
      </AccordionItem>
    </motion.div>
  )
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
      {filtered.map((faq, idx) => (
        <FAQItem key={faq.id} faq={faq} idx={idx} />
      ))}
    </Accordion>
  )
}

export function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('general')
  const [searchQuery, setSearchQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    return loadRecentSearches()
  })

  useEffect(() => {
    fetch('/api/faqs')
      .then((res) => res.json())
      .then((data) => setFaqs(data))
      .catch(() => setFaqs([]))
      .finally(() => setLoading(false))
  }, [])

  const addRecentSearch = useCallback((term: string) => {
    if (!term.trim()) return
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== term.toLowerCase())
      const updated = [term, ...filtered].slice(0, MAX_RECENT)
      saveRecentSearches(updated)
      return updated
    })
  }, [])

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([])
    saveRecentSearches([])
    toast.success('Recent searches cleared')
  }, [])

  const handleSearch = useCallback((value: string) => {
    setSearchQuery(value)
    if (value.trim().length > 1) {
      addRecentSearch(value.trim())
    }
  }, [addRecentSearch])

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
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 pr-9"
          aria-label="Search FAQ questions"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Recent search chips */}
      {!searchQuery && recentSearches.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="text-xs text-muted-foreground">Recent:</span>
          {recentSearches.map((term) => (
            <button
              key={term}
              onClick={() => setSearchQuery(term)}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            >
              <Search className="h-2.5 w-2.5" />
              {term}
            </button>
          ))}
          <button
            onClick={clearRecentSearches}
            className="text-xs text-muted-foreground transition-colors hover:text-red-500"
          >
            Clear
          </button>
        </motion.div>
      )}

      {/* Questions count */}
      {!loading && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {filtered.length} question{filtered.length !== 1 ? 's' : ''} found
          {searchQuery.trim() && (
            <span> for &ldquo;{searchQuery.trim()}&rdquo;</span>
          )}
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
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-16 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <HelpCircle className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium text-foreground">
                  No FAQs found{searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {searchQuery.trim() ? 'Try different keywords or browse categories.' : 'No FAQs available for this category.'}
                </p>
                {searchQuery.trim() && (
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <span className="text-xs text-muted-foreground">Try:</span>
                    {SUGGESTED_SEARCHES.slice(0, 4).map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setSearchQuery(suggestion)}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                      >
                        {suggestion}
                      </button>
                    ))}
                    <button
                      onClick={() => { setSearchQuery(''); setActiveTab('general') }}
                      className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      View all FAQs
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Accordion type="single" collapsible className="space-y-3">
                  {filtered.map((faq, idx) => (
                    <FAQItem key={faq.id} faq={faq} idx={idx} />
                  ))}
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
