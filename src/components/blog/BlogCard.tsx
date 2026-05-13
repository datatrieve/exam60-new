'use client'

import { useEffect, useState, useMemo } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowRight, Calendar, Clock, User } from 'lucide-react'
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

const categoryTags = ['All', 'CSEET', 'CS Executive', 'CS Professional', 'Tips & Guides']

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

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => setBlogs(data.filter((b: Blog) => b.status === 'published')))
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return blogs
    const q = activeCategory.toLowerCase()
    return blogs.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.meta_description?.toLowerCase().includes(q) ||
        b.content.toLowerCase().includes(q)
    )
  }, [blogs, activeCategory])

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
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              activeCategory === tag
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Blog cards grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
                <Skeleton className="aspect-[16/10] w-full" />
                <div className="p-6">
                  <Skeleton className="mb-3 h-4 w-24" />
                  <Skeleton className="mb-2 h-6 w-full" />
                  <Skeleton className="mb-4 h-4 w-full" />
                  <Skeleton className="h-9 w-28" />
                </div>
              </div>
            ))
          : filtered.map((blog, i) => {
              const readTime = estimateReadTime(blog.content)
              return (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  {blog.featured_image ? (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={blog.featured_image}
                        alt={blog.title}
                        fill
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
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {readTime} min read
                      </span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">
            {activeCategory !== 'All'
              ? `No articles found in "${activeCategory}".`
              : 'No blog posts available yet.'}
          </p>
        </div>
      )}
    </div>
  )
}
