'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ArrowLeft, Calendar, User } from 'lucide-react'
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

export function BlogDetail() {
  const { selectedBlogSlug, navigate } = useAppStore()
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!selectedBlogSlug) return
    fetch(`/api/blogs/${selectedBlogSlug}`)
      .then((res) => res.json())
      .then((data) => setBlog(data))
      .catch(() => setBlog(null))
      .finally(() => setLoading(false))
  }, [selectedBlogSlug])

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
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          className="mb-6 gap-1 -ml-2"
          onClick={() => navigate('blog')}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Button>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(blog.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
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
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Blog content - supports HTML with embedded Base64 images */}
        <div
          className="prose-custom mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
          style={{
            lineHeight: '1.8',
            color: 'var(--foreground)',
          }}
        />
      </div>
    </motion.div>
  )
}
