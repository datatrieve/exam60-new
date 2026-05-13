'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowLeft, Save, ImagePlus, Loader2, Eye, EyeOff } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'
import dynamic from 'next/dynamic'

// Dynamically import the MDX editor to avoid SSR issues
const MDXEditor = dynamic(
  () =>
    import('@mdxeditor/editor').then((mod) => {
      // Register the plugins we need
      return mod.default
    }),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-border bg-muted/30">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-muted-foreground">Loading editor...</span>
      </div>
    ),
  }
)

interface BlogFormData {
  title: string
  slug: string
  content: string
  featured_image: string
  meta_title: string
  meta_description: string
  status: string
}

const emptyForm: BlogFormData = {
  title: '',
  slug: '',
  content: '',
  featured_image: '',
  meta_title: '',
  meta_description: '',
  status: 'draft',
}

export function AdminBlogCreate() {
  const { navigate } = useAppStore()
  const [form, setForm] = useState<BlogFormData>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [imageUploading, setImageUploading] = useState(false)
  const [editorContent, setEditorContent] = useState('')
  const [editorReady, setEditorReady] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: generateSlug(title),
      meta_title: prev.meta_title || title,
    }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageUploading(true)
    try {
      const reader = new FileReader()
      reader.onload = () => {
        setForm((prev) => ({
          ...prev,
          featured_image: reader.result as string,
        }))
        setImageUploading(false)
      }
      reader.readAsDataURL(file)
    } catch {
      toast.error('Failed to upload image')
      setImageUploading(false)
    }
  }

  const handleEditorChange = (markdown: string) => {
    setEditorContent(markdown)
    setForm((prev) => ({ ...prev, content: markdown }))
  }

  const handleSave = async (status: string) => {
    if (!form.title.trim()) {
      toast.error('Title is required')
      return
    }
    if (!form.slug.trim()) {
      toast.error('Slug is required')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, status }),
      })
      if (res.ok) {
        toast.success(
          status === 'published'
            ? 'Blog published successfully!'
            : 'Blog saved as draft!'
        )
        navigate('admin-blogs')
        setForm(emptyForm)
        setEditorContent('')
      } else {
        const err = await res.json()
        toast.error(err.error || 'Failed to save blog')
      }
    } catch {
      toast.error('Failed to save blog')
    }
    setSaving(false)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('admin-blogs')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Create Blog Post</h1>
          <p className="text-sm text-muted-foreground">
            Write and publish a new blog article
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {/* Title */}
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter blog title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: e.target.value }))
                }
                placeholder="blog-post-slug"
              />
            </div>
          </CardContent>
        </Card>

        {/* Featured Image */}
        <Card>
          <CardContent className="space-y-4 p-6">
            <Label>Featured Image</Label>
            {form.featured_image ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                <img
                  src={form.featured_image}
                  alt="Featured"
                  className="h-full w-full object-cover"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute right-2 top-2"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, featured_image: '' }))
                  }
                >
                  Remove
                </Button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-primary/40 hover:bg-muted/30">
                {imageUploading ? (
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                ) : (
                  <ImagePlus className="h-8 w-8 text-muted-foreground" />
                )}
                <span className="mt-2 text-sm text-muted-foreground">
                  {imageUploading ? 'Uploading...' : 'Click to upload image'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            )}
          </CardContent>
        </Card>

        {/* Content Editor */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-lg">Content</CardTitle>
            <Button
              variant={showPreview ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              className="gap-2"
            >
              {showPreview ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
              {showPreview ? 'Edit' : 'Preview'}
            </Button>
          </CardHeader>
          <CardContent className="p-6">
            {showPreview ? (
              <div className="min-h-[400px] max-h-[600px] overflow-y-auto rounded-lg border border-border bg-background p-6">
                {form.content ? (
                  <div
                    className="prose prose-sm dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: form.content }}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Nothing to preview yet. Write some content first.
                  </p>
                )}
              </div>
            ) : (
              <div className="min-h-[400px] rounded-lg border border-border">
                <textarea
                  value={form.content}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, content: e.target.value }))
                    setEditorContent(e.target.value)
                  }}
                  placeholder="Write your blog content here. Supports HTML and Markdown..."
                  className="min-h-[400px] w-full resize-y rounded-lg border-0 bg-transparent p-4 text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              Tip: You can write HTML content directly. Images embedded as Base64 will be preserved.
            </p>
          </CardContent>
        </Card>

        {/* SEO */}
        <Card>
          <CardContent className="space-y-4 p-6">
            <h3 className="font-semibold text-foreground">SEO Settings</h3>
            <div className="space-y-2">
              <Label htmlFor="meta_title">Meta Title</Label>
              <Input
                id="meta_title"
                value={form.meta_title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, meta_title: e.target.value }))
                }
                placeholder="SEO title (optional)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meta_description">Meta Description</Label>
              <Textarea
                id="meta_description"
                value={form.meta_description}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    meta_description: e.target.value,
                  }))
                }
                placeholder="SEO description (optional)"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('admin-blogs')}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleSave('draft')}
            disabled={saving}
          >
            {saving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Save Draft
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => handleSave('published')}
            disabled={saving}
          >
            {saving ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            Publish
          </Button>
        </div>
      </div>
    </div>
  )
}

export function AdminBlogEdit() {
  const { selectedBlogSlug, navigate } = useAppStore()
  const [form, setForm] = useState<BlogFormData>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    if (!selectedBlogSlug) return
    fetch(`/api/blogs/${selectedBlogSlug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data) {
          setForm({
            title: data.title || '',
            slug: data.slug || '',
            content: data.content || '',
            featured_image: data.featured_image || '',
            meta_title: data.meta_title || '',
            meta_description: data.meta_description || '',
            status: data.status || 'draft',
          })
        }
      })
      .catch(() => toast.error('Failed to load blog'))
      .finally(() => setLoading(false))
  }, [selectedBlogSlug])

  const handleSave = async (status: string) => {
    if (!form.title.trim()) {
      toast.error('Title is required')
      return
    }
    setSaving(true)
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, id: selectedBlogSlug, status }),
      })
      if (res.ok) {
        toast.success('Blog updated successfully!')
        navigate('admin-blogs')
      } else {
        const err = await res.json()
        toast.error(err.error || 'Failed to update blog')
      }
    } catch {
      toast.error('Failed to update blog')
    }
    setSaving(false)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        featured_image: reader.result as string,
      }))
    }
    reader.readAsDataURL(file)
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-12 animate-pulse rounded-lg bg-muted" />
          <div className="h-96 animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('admin-blogs')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Edit Blog Post</h1>
          <p className="text-sm text-muted-foreground">Update your blog article</p>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Title *</Label>
              <Input
                id="edit-title"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-slug">Slug</Label>
              <Input
                id="edit-slug"
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: e.target.value }))
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <Label>Featured Image</Label>
            {form.featured_image ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                <img
                  src={form.featured_image}
                  alt="Featured"
                  className="h-full w-full object-cover"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute right-2 top-2"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, featured_image: '' }))
                  }
                >
                  Remove
                </Button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8 transition-colors hover:border-primary/40">
                <ImagePlus className="h-8 w-8 text-muted-foreground" />
                <span className="mt-2 text-sm text-muted-foreground">
                  Click to upload image
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-lg">Content</CardTitle>
            <Button
              variant={showPreview ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
              className="gap-2"
            >
              {showPreview ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
              {showPreview ? 'Edit' : 'Preview'}
            </Button>
          </CardHeader>
          <CardContent className="p-6">
            {showPreview ? (
              <div className="min-h-[400px] max-h-[600px] overflow-y-auto rounded-lg border border-border bg-background p-6">
                {form.content ? (
                  <div
                    className="prose prose-sm dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: form.content }}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Nothing to preview yet. Write some content first.
                  </p>
                )}
              </div>
            ) : (
              <textarea
                value={form.content}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, content: e.target.value }))
                }
                placeholder="Write your blog content here..."
                className="min-h-[400px] w-full resize-y rounded-lg border border-border bg-background p-4 text-sm outline-none placeholder:text-muted-foreground"
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <h3 className="font-semibold text-foreground">SEO Settings</h3>
            <div className="space-y-2">
              <Label htmlFor="edit-meta-title">Meta Title</Label>
              <Input
                id="edit-meta-title"
                value={form.meta_title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, meta_title: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-meta-desc">Meta Description</Label>
              <Textarea
                id="edit-meta-desc"
                value={form.meta_description}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    meta_description: e.target.value,
                  }))
                }
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('admin-blogs')}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleSave('draft')}
            disabled={saving}
          >
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Draft
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90"
            onClick={() => handleSave('published')}
            disabled={saving}
          >
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Update & Publish
          </Button>
        </div>
      </div>
    </div>
  )
}
