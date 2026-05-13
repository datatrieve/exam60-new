'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowRight, Calendar } from 'lucide-react'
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

export function BlogPage() {
  const { navigate } = useAppStore()
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => setBlogs(data.filter((b: Blog) => b.status === 'published')))
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false))
  }, [])

  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>/g, '').substring(0, 160) + '...'

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Blog
        </h1>
        <p className="mt-3 text-muted-foreground">
          Tips, guides, and insights for your CS exam preparation
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
          : blogs.map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                {blog.featured_image && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={blog.featured_image}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(blog.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-tight text-foreground group-hover:text-primary">
                    {blog.title}
                  </h3>
                  {blog.meta_description && (
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {blog.meta_description}
                    </p>
                  )}
                  <Button
                    variant="ghost"
                    className="mt-4 -ml-2 gap-1 text-primary hover:text-primary/80 hover:bg-primary/10"
                    onClick={() => navigate('blog-detail', blog.slug)}
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </motion.div>
            ))}
      </div>

      {!loading && blogs.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">No blog posts available yet.</p>
        </div>
      )}
    </div>
  )
}
