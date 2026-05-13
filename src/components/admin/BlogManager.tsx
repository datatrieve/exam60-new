'use client'

import { useEffect, useState, useCallback } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, Pencil, Trash2, ArrowLeft } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'

interface Blog {
  id: string
  title: string
  slug: string
  status: string
  createdAt: string
}

export function AdminBlogList() {
  const { navigate } = useAppStore()
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchBlogs = useCallback(() => {
    fetch('/api/blogs')
      .then((r) => r.json())
      .then((data) => setBlogs(Array.isArray(data) ? data : []))
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let cancelled = false
    const load = () => {
      fetch('/api/admin/blogs')
        .then((r) => r.json())
        .then((data) => { if (!cancelled) setBlogs(Array.isArray(data?.blogs) ? data.blogs : []) })
        .catch(() => { if (!cancelled) setBlogs([]) })
        .finally(() => { if (!cancelled) setLoading(false) })
    }
    load()
    return () => { cancelled = true }
  }, [])

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const res = await fetch(`/api/admin/blogs?id=${deleteId}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        toast.success('Blog deleted successfully')
        fetchBlogs()
      } else {
        toast.error('Failed to delete blog')
      }
    } catch {
      toast.error('Failed to delete blog')
    }
    setDeleteId(null)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('admin')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Manage Blogs</h1>
            <p className="text-sm text-muted-foreground">
              {blogs.length} total blog posts
            </p>
          </div>
        </div>
        <Button
          className="gap-2 bg-primary hover:bg-primary/90"
          onClick={() => navigate('admin-blog-create')}
        >
          <Plus className="h-4 w-4" />
          Create New
        </Button>
      </div>

      {loading ? (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">No blog posts yet.</p>
          <Button
            className="mt-4 bg-primary hover:bg-primary/90"
            onClick={() => navigate('admin-blog-create')}
          >
            Create First Blog
          </Button>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blogs.map((blog) => (
                <TableRow key={blog.id}>
                  <TableCell className="font-medium">{blog.title}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant={
                        blog.status === 'published' ? 'default' : 'secondary'
                      }
                      className={
                        blog.status === 'published'
                          ? 'bg-primary/10 text-primary'
                          : ''
                      }
                    >
                      {blog.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {new Date(blog.createdAt).toLocaleDateString('en-IN')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          navigate('admin-blog-edit', blog.id)
                        }
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteId(blog.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Delete confirmation */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Delete Blog</DialogTitle>
            <DialogDescription className="sr-only">
              Confirm deletion of this blog post
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete this blog post? This action cannot be
            undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
