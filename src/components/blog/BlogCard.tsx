'use client'

import { useEffect, useState, useMemo } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ArrowRight, Calendar, Clock, User, Search, X, Bookmark, BookmarkCheck } from 'lucide-react'
import { useAppStore } from '@/lib/store'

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

const categoryTags = ['All', 'CSEET', 'CS Executive', 'CS Professional', 'Tips & Guides', 'Bookmarked']

// Deterministic pseudo-random bookmark count based on slug
function getBookmarkCount(slug: string): number {
  let hash = 0
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash) + slug.charCodeAt(i)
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

function estimateReadTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, '')
  const wordCount = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(wordCount / 200))
}

export function BlogPage() {
  const { navigate } = useAppStore()
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarks, setBookmarks] = useState<string[]>([])
  const [bookmarkAnimation, setBookmarkAnimation] = useState<string | null>(null)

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

  const toggleBookmark = (slug: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updated = bookmarks.includes(slug)
      ? bookmarks.filter((s) => s !== slug)
      : [...bookmarks, slug]
    localStorage.setItem('missioncs-bookmarks', JSON.stringify(updated))
    setBookmarks(updated)
    // Animate bookmark icon on add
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
    return result
  }, [blogs, activeCategory, searchQuery, bookmarks])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-background px-6 py-12 text-center sm:px-12 sm:py-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
        >
          Mission CS Blog
        </motion.h1>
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

      {/* Category filter chips */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {categoryTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveCategory(tag)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              activeCategory === tag
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            {tag}
            {tag === 'Bookmarked' && bookmarks.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white">
                {bookmarks.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Search input */}
      <div className="relative mt-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 pr-9"
          aria-label="Search blog posts"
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

      {/* Results count */}
      {!loading && (
        <p className="mt-3 text-sm text-muted-foreground">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''} found
          {searchQuery.trim() && (
            <span> for &ldquo;{searchQuery.trim()}&rdquo;</span>
          )}
        </p>
      )}

      {/* Blog cards grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="animate-shimmer-bg aspect-[16/10] w-full" />
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="animate-shimmer-bg h-3 w-20 rounded" />
                    <div className="animate-shimmer-bg h-3 w-24 rounded" />
                  </div>
                  <div className="animate-shimmer-bg h-5 w-full rounded" />
                  <div className="animate-shimmer-bg h-5 w-3/4 rounded" />
                  <div className="animate-shimmer-bg h-4 w-full rounded" />
                  <div className="animate-shimmer-bg h-4 w-2/3 rounded" />
                  <div className="flex items-center justify-between pt-2">
                    <div className="animate-shimmer-bg h-8 w-28 rounded-md" />
                    <div className="animate-shimmer-bg h-3 w-16 rounded" />
                  </div>
                </div>
              </div>
            ))
          : filtered.map((blog, i) => {
              const readTime = estimateReadTime(blog.content)
              const isBookmarked = bookmarks.includes(blog.slug)
              return (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  {/* Bookmark button on card with bounce animation */}
                  <motion.button
                    onClick={(e) => toggleBookmark(blog.slug, e)}
                    animate={
                      bookmarkAnimation === blog.slug
                        ? { scale: [1, 1.4, 0.9, 1.2, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className={`focus-ring absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-white/80 text-muted-foreground backdrop-blur-sm transition-all ${isBookmarked ? 'opacity-100 !border-amber-300 !text-amber-500' : 'opacity-0 group-hover:opacity-100 hover:border-amber-300 hover:text-amber-600'} dark:bg-black/60`}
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
                      <span className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        Mission CS Team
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
                        className="-ml-2 gap-1 text-primary hover:text-primary/80 hover:bg-primary/10"
                        onClick={() => navigate('blog-detail', blog.slug)}
                      >
                        Read More
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bookmark className="h-3 w-3" />
                          {getBookmarkCount(blog.slug)} bookmarks
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {readTime} min read
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">
            {searchQuery.trim()
              ? `No articles found matching "${searchQuery.trim()}".`
              : activeCategory !== 'All'
                ? `No articles found in "${activeCategory}".`
                : 'No blog posts available yet.'}
          </p>
          {searchQuery.trim() && (
            <button
              onClick={() => setSearchQuery('')}
              className="mt-3 text-sm font-medium text-primary hover:text-primary/80"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  )
}
