'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Plus, Pencil, Trash2, Loader2 } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'
import StarRating from '@/components/shared/StarRating'

interface Review {
  id: string
  authorName: string
  reviewBody: string
  rating: number
  courseType: string
  isFeatured: boolean
  datePublished: string
}

const emptyReview = {
  authorName: '',
  reviewBody: '',
  rating: 5,
  courseType: 'cseet',
  isFeatured: false,
}

export function AdminReviewManager() {
  const { navigate } = useAppStore()
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyReview)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchReviews = useCallback(() => {
    fetch('/api/reviews')
      .then((r) => r.json())
      .then((data) => setReviews(Array.isArray(data) ? data : []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let cancelled = false
    const load = () => {
      fetch('/api/reviews')
        .then((r) => r.json())
        .then((data) => { if (!cancelled) setReviews(Array.isArray(data) ? data : []) })
        .catch(() => { if (!cancelled) setReviews([]) })
        .finally(() => { if (!cancelled) setLoading(false) })
    }
    load()
    return () => { cancelled = true }
  }, [])

  const openCreate = () => {
    setForm(emptyReview)
    setEditId(null)
  }

  const openEdit = (review: Review) => {
    setForm({
      authorName: review.authorName,
      reviewBody: review.reviewBody,
      rating: review.rating,
      courseType: review.courseType,
      isFeatured: review.isFeatured,
    })
    setEditId(review.id)
  }

  const handleSave = async () => {
    if (!form.authorName.trim() || !form.reviewBody.trim()) {
      toast.error('Author name and review are required')
      return
    }
    setSaving(true)
    try {
      const url = editId
        ? `/api/admin/reviews?id=${editId}`
        : '/api/admin/reviews'
      const method = editId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        toast.success(editId ? 'Review updated!' : 'Review created!')
        setForm(emptyReview)
        setEditId(null)
        fetchReviews()
      } else {
        toast.error('Failed to save review')
      }
    } catch {
      toast.error('Failed to save review')
    }
    setSaving(false)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const res = await fetch(`/api/admin/reviews?id=${deleteId}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Review deleted')
        fetchReviews()
      }
    } catch {
      toast.error('Failed to delete review')
    }
    setDeleteId(null)
  }

  const courseLabel = (t: string) => {
    switch (t) {
      case 'cseet': return 'CSEET'
      case 'cs-executive': return 'CS Executive'
      case 'cs-professional': return 'CS Professional'
      default: return t
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('admin')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Manage Reviews</h1>
            <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
          </div>
        </div>
        <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add Review
        </Button>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={editId !== null || (form.authorName !== '' && editId === null)} onOpenChange={(open) => { if (!open) { setEditId(null); setForm(emptyReview) } }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit Review' : 'Add New Review'}</DialogTitle>
            <DialogDescription className="sr-only">{editId ? 'Edit the review details' : 'Add a new student review'}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Author Name *</Label>
              <Input
                value={form.authorName}
                onChange={(e) => setForm((p) => ({ ...p, authorName: e.target.value }))}
                placeholder="Student name"
              />
            </div>
            <div className="space-y-2">
              <Label>Review *</Label>
              <Textarea
                value={form.reviewBody}
                onChange={(e) => setForm((p) => ({ ...p, reviewBody: e.target.value }))}
                placeholder="Review text"
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Rating</Label>
                <Select
                  value={String(form.rating)}
                  onValueChange={(v) => setForm((p) => ({ ...p, rating: parseFloat(v) }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[5, 4.5, 4, 3.5, 3, 2.5, 2, 1].map((r) => (
                      <SelectItem key={r} value={String(r)}>{r} / 5</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Course Type</Label>
                <Select
                  value={form.courseType}
                  onValueChange={(v) => setForm((p) => ({ ...p, courseType: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cseet">CSEET</SelectItem>
                    <SelectItem value="cs-executive">CS Executive</SelectItem>
                    <SelectItem value="cs-professional">CS Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={form.isFeatured}
                onChange={(e) => setForm((p) => ({ ...p, isFeatured: e.target.checked }))}
                className="h-4 w-4 rounded border-border"
              />
              <Label htmlFor="featured">Featured review</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setEditId(null); setForm(emptyReview) }}>Cancel</Button>
            <Button className="bg-primary hover:bg-primary/90" onClick={handleSave} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editId ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reviews List */}
      {loading ? (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">No reviews yet.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Author</TableHead>
                <TableHead className="hidden sm:table-cell">Rating</TableHead>
                <TableHead className="hidden md:table-cell">Course</TableHead>
                <TableHead className="hidden md:table-cell">Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell className="font-medium">{review.authorName}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <StarRating rating={review.rating} size="sm" />
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {courseLabel(review.courseType)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {review.isFeatured ? (
                      <Badge className="bg-primary/10 text-primary">Yes</Badge>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(review)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteId(review.id)}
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

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Delete Review</DialogTitle>
            <DialogDescription className="sr-only">Confirm deletion of this review</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this review?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
