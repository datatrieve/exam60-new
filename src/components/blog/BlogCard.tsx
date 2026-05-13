'use client'

import { useEffect, useState, useMemo, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ArrowRight, Calendar, Clock, User, Search, X, Bookmark, BookmarkCheck, Sparkles, TrendingUp, Star, SlidersHorizontal } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'

interface Blog {
  id: string
  title: string
  slug: string
  content: string
  featured_image: string | null
  meta_title: string | null
  meta_description: string | null
  status: string
  createdAt: string
}

type SortOption = 'newest' | 'popular' | 'az'

const categoryTags = ['All', 'CSEET', 'CS Executive', 'CS Professional', 'Tips & Guides', 'Bookmarked']
const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'az', label: 'A-Z' },
]
const RECENT_SEARCHES_KEY = 'missioncs-blog-recent-searches'
const MAX_RECENT = 5

// Deterministic pseudo-random view count based on slug
function getViewCount(slug: string): number {
  let hash = 0
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash) + slug.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) % 500 + 50
}

// Deterministic pseudo-random bookmark count based on slug
function getBookmarkCount(slug: string): number {
  let hash = 0
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 7) - hash) + slug.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) % 30 + 5
}

function getBookmarks(): string[] {
  try {
    return JSON.parse(localStorage.getItem('missioncs-bookmarks') || '[]')
  } catch {
    return []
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

function estimateReadTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, '')
  const wordCount = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(wordCount / 200))
}

function AuthorAvatar() {
  return (
    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-[10px] font-bold text-white shadow-sm">
      M
    </div>
  )
}

export function BlogPage() {
  const { navigate } = useAppStore()
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarks, setBookmarks] = useState<string[]>([])
  const [bookmarkAnimation, setBookmarkAnimation] = useState<string | null>(null)
  const [sortOption, setSortOption] = useState<SortOption>('newest')
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    return loadRecentSearches()
  })
  const [showSortMenu, setShowSortMenu] = useState(false)

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => setBlogs(data.filter((b: Blog) => b.status === 'published')))
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false))
  }, [])

  // Load bookmarks
  useEffect(() => {
    const loadBookmarks = () => setBookmarks(getBookmarks())
    loadBookmarks()
    const interval = setInterval(loadBookmarks, 500)
    return () => clearInterval(interval)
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
    if (value.trim().length > 2) {
      addRecentSearch(value.trim())
    }
  }, [addRecentSearch])

  const toggleBookmark = (slug: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updated = bookmarks.includes(slug)
      ? bookmarks.filter((s) => s !== slug)
      : [...bookmarks, slug]
    localStorage.setItem('missioncs-bookmarks', JSON.stringify(updated))
    setBookmarks(updated)
    if (!bookmarks.includes(slug)) {
      setBookmarkAnimation(slug)
      setTimeout(() => setBookmarkAnimation(null), 400)
    }
  }

  const filtered = useMemo(() => {
    let result = blogs
    if (activeCategory === 'Bookmarked') {
      result = result.filter((b) => bookmarks.includes(b.slug))
    } else if (activeCategory !== 'All') {
      const q = activeCategory.toLowerCase()
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.meta_description?.toLowerCase().includes(q) ||
          b.content.toLowerCase().includes(q)
      )
    }
    if (searchQuery.trim()) {
      const sq = searchQuery.toLowerCase().trim()
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(sq) ||
          b.content.toLowerCase().includes(sq) ||
          b.meta_description?.toLowerCase().includes(sq)
      )
    }
    // Sort
    if (sortOption === 'newest') {
      result = [...result].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    } else if (sortOption === 'popular') {
      result = [...result].sort((a, b) => getViewCount(b.slug) - getViewCount(a.slug))
    } else if (sortOption === 'az') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title))
    }
    return result
  }, [blogs, activeCategory, searchQuery, bookmarks, sortOption])

  const trendingThreshold = blogs.length > 0
    ? [...blogs].sort((a, b) => getViewCount(b.slug) - getViewCount(a.slug)).slice(0, Math.max(1, Math.ceil(blogs.length * 0.3)))
    : []

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-background px-6 py-12 text-center sm:px-12 sm:py-16"
      >
        <div className="absolute inset-0 dotted-pattern pointer-events-none opacity-[0.04]" />
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Knowledge Hub
          </div>
          <h1 className="text-shadow-primary text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Mission CS Blog
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Tips, guides, and insights for your CS exam preparation. Stay updated
            with the latest strategies from AIR rankers and industry experts.
          </motion.p>
        </div>
      </motion.div>

      {/* Category filter chips with active animation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {categoryTags.map((tag, i) => (
          <motion.button
            key={tag}
            onClick={() => setActiveCategory(tag)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: i * 0.04 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
              activeCategory === tag
                ? 'chip-active text-primary-foreground shadow-sm shadow-primary/20'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            {tag}
            {tag === 'Bookmarked' && bookmarks.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white shadow-sm"
              >
                {bookmarks.length}
              </motion.span>
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Search input + Sort */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="relative mt-4 flex items-center gap-2"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors focus-within:text-primary" />
          <Input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="input-animated pl-9 pr-9 h-11 rounded-lg transition-all duration-300"
            aria-label="Search blog posts"
          />
          {searchQuery && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </motion.button>
          )}
        </div>
        {/* Sort dropdown */}
        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            className="gap-2 h-11"
            onClick={() => setShowSortMenu(!showSortMenu)}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{SORT_OPTIONS.find((o) => o.value === sortOption)?.label}</span>
          </Button>
          <AnimatePresence>
            {showSortMenu && (
              <motion.div
                initial={{ opacity: 0, y: -5, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.95 }}
                className="absolute right-0 top-12 z-20 min-w-[140px] rounded-lg border border-border bg-popover p-1 shadow-lg"
              >
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setSortOption(opt.value)
                      setShowSortMenu(false)
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                      sortOption === opt.value
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Recent search chips */}
      {!loading && !searchQuery && recentSearches.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-3 flex flex-wrap items-center gap-2"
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

      {/* Results count */}
      {!loading && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-3 text-sm text-muted-foreground"
        >
          {filtered.length} result{filtered.length !== 1 ? 's' : ''} found
          {searchQuery.trim() && (
            <span> for &ldquo;{searchQuery.trim()}&rdquo;</span>
          )}
        </motion.p>
      )}

      {/* Blog cards grid with staggered entrance */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="skeleton-shine aspect-[16/10] w-full" />
                <div className="p-6 space-y-3">
                  <div className="skeleton-shine h-3 w-20 rounded" />
                  <div className="skeleton-shine h-5 w-full rounded" />
                  <div className="skeleton-shine h-5 w-3/4 rounded" />
                  <div className="skeleton-shine h-4 w-full rounded" />
                  <div className="skeleton-shine h-4 w-2/3 rounded" />
                  <div className="flex items-center justify-between pt-2">
                    <div className="skeleton-shine h-8 w-28 rounded-md" />
                    <div className="skeleton-shine h-3 w-16 rounded" />
                  </div>
                </div>
              </div>
            ))
          : filtered.map((blog, i) => {
              const readTime = estimateReadTime(blog.content)
              const isBookmarked = bookmarks.includes(blog.slug)
              const isFeatured = i === 0 && activeCategory === 'All' && !searchQuery.trim()
              const isTrending = trendingThreshold.some((t) => t.slug === blog.slug)
              return (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`group relative overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover-scale-float ${
                    isFeatured ? 'border-amber-300 hover:border-amber-400 dark:border-amber-700' : 'border-border hover:border-primary/30'
                  }`}
                >
                  {/* Featured badge */}
                  {isFeatured && (
                    <div className="absolute left-3 top-3 z-10">
                      <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-600 text-white shadow-sm gap-1">
                        <Star className="h-3 w-3" />
                        Featured
                      </Badge>
                    </div>
                  )}

                  {/* Trending badge */}
                  {isTrending && !isFeatured && (
                    <div className="absolute left-3 top-3 z-10">
                      <Badge variant="secondary" className="bg-rose-100 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-400 gap-1">
                        <TrendingUp className="h-3 w-3" />
                        Trending
                      </Badge>
                    </div>
                  )}

                  {/* Bookmark button on card with bounce animation */}
                  <motion.button
                    onClick={(e) => toggleBookmark(blog.slug, e)}
                    animate={
                      bookmarkAnimation === blog.slug
                        ? { scale: [1, 1.4, 0.9, 1.2, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className={`focus-ring absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-white/80 text-muted-foreground backdrop-blur-sm transition-all duration-300 ${isBookmarked ? 'opacity-100 !border-amber-300 !text-amber-500 shadow-sm shadow-amber-200/50' : 'opacity-0 group-hover:opacity-100 hover:border-amber-300 hover:text-amber-600'} dark:bg-black/60`}
                    aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="h-4 w-4 text-amber-500" />
                    ) : (
                      <Bookmark className="h-4 w-4" />
                    )}
                  </motion.button>
                  {blog.featured_image ? (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={blog.featured_image}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  ) : (
                    <div className="relative flex aspect-[16/10] items-end overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-emerald-50">
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                      <div className="relative p-4">
                        <Badge variant="secondary" className="text-primary">
                          {blog.meta_title || 'Article'}
                        </Badge>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <AuthorAvatar />
                        <span className="font-medium text-foreground">Mission CS Team</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(blog.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold leading-tight text-foreground transition-colors group-hover:text-primary">
                      {blog.title}
                    </h3>
                    {blog.meta_description && (
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                        {blog.meta_description}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between">
                      <Button
                        variant="ghost"
                        className="-ml-2 gap-1 text-primary hover:text-primary/80 hover:bg-primary/10 transition-all duration-200"
                        onClick={() => navigate('blog-detail', blog.slug)}
                      >
                        Read More
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Button>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <TrendingUp className="h-3 w-3" />
                          {getViewCount(blog.slug)}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {readTime} min
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
      </div>

      {/* No results with suggestions */}
      {!loading && filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-16 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Search className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium text-foreground">
            {searchQuery.trim()
              ? `No articles found for "${searchQuery.trim()}"`
              : activeCategory !== 'All'
                ? `No articles in "${activeCategory}"`
                : 'No blog posts available yet.'}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {searchQuery.trim() ? 'Try different keywords or browse categories.' : 'Check back soon for new content!'}
          </p>
          {searchQuery.trim() && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {recentSearches.length > 0 && (
                <>
                  <span className="text-xs text-muted-foreground">Try:</span>
                  {recentSearches.slice(0, 3).map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                    >
                      {term}
                    </button>
                  ))}
                </>
              )}
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All') }}
                className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                View all articles
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
