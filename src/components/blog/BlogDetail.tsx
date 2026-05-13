'use client'

import { useEffect, useState, useMemo, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { useToast } from '@/hooks/use-toast'
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Home,
  ChevronRight,
  Twitter,
  Linkedin,
  Share2,
  BookOpen,
  Link2,
  Check,
  Bookmark,
  BookmarkCheck,
  Eye,
  Sparkles,
} from 'lucide-react'
import { useAppStore } from '@/lib/store'

interface Blog {
  id: string
  title: string
  slug: string
  content: string
  featured_image: string | null
  meta_title: string | null
  meta_description: string | null
  createdAt: string
}

interface HeadingItem {
  id: string
  text: string
  level: number
}

function extractHeadings(html: string): HeadingItem[] {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')
  const headings = doc.querySelectorAll('h2, h3')
  const items: HeadingItem[] = []
  headings.forEach((h) => {
    const id = h.id || h.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `heading-${items.length}`
    items.push({
      id,
      text: h.textContent || '',
      level: h.tagName === 'H2' ? 2 : 3,
    })
  })
  return items
}

function estimateReadTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, '')
  const wordCount = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(wordCount / 200))
}

function addHeadingIds(html: string): string {
  let counter = 0
  return html.replace(/<(h[23])([^>]*)>/gi, (_match, tag, attrs) => {
    counter++
    return `<${tag}${attrs} id="heading-${counter}">`
  })
}

export function BlogDetail() {
  const { selectedBlogSlug, navigate } = useAppStore()
  const [blog, setBlog] = useState<Blog | null>(null)
  const [allBlogs, setAllBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [activeHeading, setActiveHeading] = useState('')
  const [readingProgress, setReadingProgress] = useState(0)
  const [linkCopied, setLinkCopied] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isRead, setIsRead] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (!selectedBlogSlug) return
    fetch(`/api/blogs/${selectedBlogSlug}`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch(() => setBlog(null))
      .finally(() => setLoading(false))
  }, [selectedBlogSlug])

  // Load bookmark and read state from localStorage
  useEffect(() => {
    if (!selectedBlogSlug) return
    const loadState = () => {
      try {
        const bookmarks = JSON.parse(localStorage.getItem('missioncs-bookmarks') || '[]')
        setBookmarked(bookmarks.includes(selectedBlogSlug))
        const readArticles = JSON.parse(localStorage.getItem('missioncs-read-articles') || '[]')
        setIsRead(readArticles.includes(selectedBlogSlug))
      } catch {
        // ignore
      }
    }
    loadState()
  }, [selectedBlogSlug])

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => setAllBlogs(data.filter((b: Blog) => b.status === 'published')))
      .catch(() => setAllBlogs([]))
  }, [])

  // Intersection observer for active heading tracking
  useEffect(() => {
    if (!blog) return
    const html = addHeadingIds(blog.content)
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    const ids = Array.from(doc.querySelectorAll('h2, h3')).map((h) => `heading-${Array.from(doc.querySelectorAll('h2, h3')).indexOf(h) + 1}`)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [blog])

  // Reading progress tracker - also persists in localStorage per slug
  useEffect(() => {
    // Restore saved progress on mount/slug change
    if (selectedBlogSlug) {
      try {
        const progressMap = JSON.parse(localStorage.getItem('missioncs-reading-progress') || '{}')
        const savedProgress = progressMap[selectedBlogSlug]
        if (savedProgress && savedProgress > 0) {
          // Use requestAnimationFrame to avoid synchronous setState in effect
          requestAnimationFrame(() => setReadingProgress(savedProgress))
        }
      } catch {
        // ignore
      }
    }

    const handleScroll = () => {
      const contentEl = document.querySelector('.prose-custom')
      if (!contentEl || !selectedBlogSlug) return
      const rect = contentEl.getBoundingClientRect()
      const totalHeight = contentEl.scrollHeight
      const viewportHeight = window.innerHeight
      const scrolled = Math.max(0, -rect.top)
      const progress = Math.min(100, Math.round((scrolled / (totalHeight - viewportHeight)) * 100))
      setReadingProgress(progress)
      if (progress >= 100 && !showConfetti) {
        setShowConfetti(true)
      }
      // Save progress to localStorage per slug
      try {
        const progressMap = JSON.parse(localStorage.getItem('missioncs-reading-progress') || '{}')
        progressMap[selectedBlogSlug] = progress
        localStorage.setItem('missioncs-reading-progress', JSON.stringify(progressMap))
      } catch {
        // ignore
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [blog, showConfetti, selectedBlogSlug])

  const headings = useMemo(() => {
    if (!blog) return []
    return extractHeadings(addHeadingIds(blog.content))
  }, [blog])

  const relatedArticles = useMemo(() => {
    if (!blog || allBlogs.length === 0) return []
    return allBlogs
      .filter((b) => b.slug !== blog.slug)
      .slice(0, 3)
  }, [blog, allBlogs])

  const readTime = useMemo(() => {
    if (!blog) return 0
    return estimateReadTime(blog.content)
  }, [blog])

  const timeRemaining = useMemo(() => {
    if (readTime === 0) return 0
    return Math.max(0, Math.ceil(readTime * (1 - readingProgress / 100)))
  }, [readTime, readingProgress])

  const processedContent = useMemo(() => {
    if (!blog) return ''
    return addHeadingIds(blog.content)
  }, [blog])

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareTitle = blog?.title || ''

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveHeading(id)
    }
  }

  const handleCopyLink = useCallback(() => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
      setLinkCopied(true)
      toast({
        title: 'Link copied!',
        description: 'Article link has been copied to your clipboard.',
      })
      setTimeout(() => setLinkCopied(false), 2000)
    }).catch(() => {
      toast({
        title: 'Could not copy',
        description: 'Please copy the URL from your browser address bar.',
      })
    })
  }, [toast])

  const toggleBookmark = useCallback(() => {
    if (!selectedBlogSlug) return
    try {
      const bookmarks = JSON.parse(localStorage.getItem('missioncs-bookmarks') || '[]')
      let updated: string[]
      if (bookmarks.includes(selectedBlogSlug)) {
        updated = bookmarks.filter((s: string) => s !== selectedBlogSlug)
      } else {
        updated = [...bookmarks, selectedBlogSlug]
      }
      localStorage.setItem('missioncs-bookmarks', JSON.stringify(updated))
      setBookmarked(!bookmarked)
      toast({
        title: bookmarked ? 'Bookmark removed' : 'Article bookmarked!',
        description: bookmarked ? 'Removed from your bookmarks.' : 'You can find this in your bookmarked articles.',
      })
    } catch {
      // ignore
    }
  }, [selectedBlogSlug, bookmarked, toast])

  const handleMarkAsRead = useCallback(() => {
    if (!selectedBlogSlug) return
    try {
      const readArticles = JSON.parse(localStorage.getItem('missioncs-read-articles') || '[]')
      if (!readArticles.includes(selectedBlogSlug)) {
        readArticles.push(selectedBlogSlug)
        localStorage.setItem('missioncs-read-articles', JSON.stringify(readArticles))
        setIsRead(true)
        toast({
          title: 'Marked as read ✓',
          description: 'This article has been saved to your reading history.',
        })
      }
    } catch {
      // ignore
    }
  }, [selectedBlogSlug, toast])

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-9 w-32" />
        <Skeleton className="mb-4 h-10 w-3/4" />
        <Skeleton className="mb-8 aspect-[16/10] w-full rounded-xl" />
        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-muted-foreground">Blog post not found.</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => navigate('blog')}
        >
          Back to Blog
        </Button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button
            onClick={() => navigate('blog')}
            className="transition-colors hover:text-foreground"
          >
            Blog
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="max-w-[200px] truncate font-medium text-foreground">
            {blog.title}
          </span>
        </nav>

        <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-12">
          {/* Main content */}
          <div className="max-w-3xl">
            {/* Back button */}
            <Button
              variant="ghost"
              className="mb-6 gap-1 -ml-2"
              onClick={() => navigate('blog')}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>

            {/* Metadata row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(blog.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {timeRemaining > 0 ? `${timeRemaining} min left` : 'Done!'}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                Mission CS Team
              </span>
              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={handleMarkAsRead}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                    isRead
                      ? 'border-primary/30 bg-primary/5 text-primary'
                      : 'border-border text-muted-foreground hover:border-primary/20 hover:text-foreground'
                  }`}
                >
                  <Eye className="h-3 w-3" />
                  {isRead ? 'Read' : 'Mark as Read'}
                </button>
                <button
                  onClick={toggleBookmark}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                    bookmarked
                      ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-400'
                      : 'border-border text-muted-foreground hover:border-amber-300 hover:text-amber-600'
                  }`}
                >
                  {bookmarked ? (
                    <BookmarkCheck className="h-3 w-3" />
                  ) : (
                    <Bookmark className="h-3 w-3" />
                  )}
                  {bookmarked ? 'Saved' : 'Bookmark'}
                </button>
              </div>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
              {blog.title}
            </h1>

            {blog.meta_description && (
              <p className="mt-3 text-lg text-muted-foreground">
                {blog.meta_description}
              </p>
            )}

            {blog.featured_image && (
              <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-xl">
                <Image
                  src={blog.featured_image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Blog content */}
            <div
              className="prose-custom mt-8 max-w-none scroll-mt-24"
              dangerouslySetInnerHTML={{ __html: processedContent }}
              style={{
                lineHeight: '1.8',
                color: 'var(--foreground)',
              }}
            />

            {/* Article End Divider */}
            <div className="article-end-divider">
              <span className="end-icon">✦</span>
            </div>

            {/* Share buttons */}
            <Separator className="my-10" />
            <div className="flex items-center gap-3">
              <Share2 className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">Share this article</span>
              <div className="ml-2 flex items-center gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-emerald-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                  aria-label="Share on WhatsApp"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
                <button
                  onClick={handleCopyLink}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                    linkCopied
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                  aria-label="Copy article link"
                >
                  {linkCopied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Link2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <>
                <Separator className="my-10" />
                <div>
                  <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Related Articles
                  </h3>
                  <div className="mt-6 space-y-4">
                    {relatedArticles.map((article) => (
                      <button
                        key={article.id}
                        onClick={() => navigate('blog-detail', article.slug)}
                        className="group block w-full rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
                      >
                        <h4 className="font-semibold text-foreground transition-colors group-hover:text-primary">
                          {article.title}
                        </h4>
                        <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(article.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {estimateReadTime(article.content)} min read
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Table of Contents sidebar (desktop) */}
          {headings.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Table of Contents
                </h4>
                {/* Reading progress */}
                <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Reading Progress</span>
                  <span className="font-semibold text-primary">{readingProgress}%</span>
                </div>
                {timeRemaining > 0 && readingProgress > 0 && readingProgress < 100 && (
                  <p className="mb-3 text-xs text-muted-foreground">
                    ⏱ ~{timeRemaining} min remaining
                  </p>
                )}
                {/* Celebration message */}
                <AnimatePresence>
                  {readingProgress >= 100 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-center"
                    >
                      <div className="relative flex items-center justify-center">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <p className="ml-1.5 text-xs font-semibold text-primary">
                          You&apos;ve finished this article! 🎉
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="mb-4 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${readingProgress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <nav className="relative space-y-1">
                  {/* Vertical progress line */}
                  <div className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-muted">
                    <motion.div
                      className="w-full rounded-full bg-primary"
                      initial={{ height: '0%' }}
                      animate={{ height: `${readingProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  {headings.map((heading) => (
                    <button
                      key={heading.id}
                      onClick={() => scrollToHeading(heading.id)}
                      className={`relative block w-full text-left text-sm transition-all ${
                        heading.level === 3 ? 'pl-6' : 'pl-4'
                      } ${
                        activeHeading === heading.id
                          ? 'font-semibold text-primary border-l-2 border-primary bg-primary/5 py-1 rounded-r-md -ml-0.5 pl-[calc(1rem-2px)]'
                          : 'text-muted-foreground hover:text-foreground py-1'
                      } ${heading.level === 3 && activeHeading === heading.id ? 'pl-[calc(1.5rem-2px)]' : ''}`}
                    >
                      {heading.text}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>
          )}
        </div>

        {/* Reading Progress Ring - Fixed bottom-right */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: readingProgress > 0 ? 1 : 0, opacity: readingProgress > 0 ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="fixed right-5 bottom-20 z-50 flex items-center justify-center"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={`Reading progress: ${readingProgress}%. Click to scroll to top.`}
        >
          <svg
            width="52"
            height="52"
            viewBox="0 0 52 52"
            className="transform -rotate-90"
          >
            <circle
              cx="26"
              cy="26"
              r="22"
              fill="white"
              stroke="currentColor"
              strokeWidth="3"
              className="text-border dark:text-card"
            />
            <motion.circle
              cx="26"
              cy="26"
              r="22"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 22}
              initial={{ strokeDashoffset: 2 * Math.PI * 22 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 22 * (1 - readingProgress / 100) }}
              transition={{ duration: 0.3 }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute text-[11px] font-bold text-foreground">
            {readingProgress}%
          </span>
        </motion.button>
      </div>
    </motion.div>
  )
}
