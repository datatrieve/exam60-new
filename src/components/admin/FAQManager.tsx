'use client'

import { useEffect, useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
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
import { ArrowLeft, Plus, Pencil, Trash2, Loader2 } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'

interface FAQ {
  id: string
  question: string
  answer: string
  courseType: string
  order: number
}

const emptyFAQ = { question: '', answer: '', courseType: 'general', order: 0 }

export function AdminFAQManager() {
  const { navigate } = useAppStore()
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [loading, setLoading] = useState(true)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyFAQ)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const fetchFAQs = useCallback(() => {
    fetch('/api/faqs')
      .then((r) => r.json())
      .then((data) => setFaqs(Array.isArray(data) ? data : []))
      .catch(() => setFaqs([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let cancelled = false
    const load = () => {
      fetch('/api/faqs')
        .then((r) => r.json())
        .then((data) => { if (!cancelled) setFaqs(Array.isArray(data) ? data : []) })
        .catch(() => { if (!cancelled) setFaqs([]) })
        .finally(() => { if (!cancelled) setLoading(false) })
    }
    load()
    return () => { cancelled = true }
  }, [])

  const openCreate = () => {
    setForm(emptyFAQ)
    setEditId(null)
  }

  const openEdit = (faq: FAQ) => {
    setForm({
      question: faq.question,
      answer: faq.answer,
      courseType: faq.courseType,
      order: faq.order,
    })
    setEditId(faq.id)
  }

  const handleSave = async () => {
    if (!form.question.trim() || !form.answer.trim()) {
      toast.error('Question and answer are required')
      return
    }
    setSaving(true)
    try {
      const url = editId
        ? `/api/admin/faqs?id=${editId}`
        : '/api/admin/faqs'
      const method = editId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        toast.success(editId ? 'FAQ updated!' : 'FAQ created!')
        setForm(emptyFAQ)
        setEditId(null)
        fetchFAQs()
      } else {
        toast.error('Failed to save FAQ')
      }
    } catch {
      toast.error('Failed to save FAQ')
    }
    setSaving(false)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    try {
      const res = await fetch(`/api/admin/faqs?id=${deleteId}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('FAQ deleted')
        fetchFAQs()
      }
    } catch {
      toast.error('Failed to delete FAQ')
    }
    setDeleteId(null)
  }

  const courseLabel = (t: string) => {
    switch (t) {
      case 'cseet': return 'CSEET'
      case 'cs-executive': return 'CS Executive'
      case 'cs-professional': return 'CS Professional'
      default: return 'General'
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
            <h1 className="text-2xl font-bold text-foreground">Manage FAQs</h1>
            <p className="text-sm text-muted-foreground">{faqs.length} FAQs</p>
          </div>
        </div>
        <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={openCreate}>
          <Plus className="h-4 w-4" /> Add FAQ
        </Button>
      </div>

      {/* Create/Edit Form */}
      <Dialog open={editId !== null || (form.question !== '' && editId === null)} onOpenChange={(open) => { if (!open) { setEditId(null); setForm(emptyFAQ) } }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit FAQ' : 'Add New FAQ'}</DialogTitle>
            <DialogDescription className="sr-only">{editId ? 'Edit the FAQ question and answer' : 'Create a new FAQ entry'}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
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
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="cseet">CSEET</SelectItem>
                  <SelectItem value="cs-executive">CS Executive</SelectItem>
                  <SelectItem value="cs-professional">CS Professional</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Question *</Label>
              <Input
                value={form.question}
                onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))}
                placeholder="Enter question"
              />
            </div>
            <div className="space-y-2">
              <Label>Answer *</Label>
              <Textarea
                value={form.answer}
                onChange={(e) => setForm((p) => ({ ...p, answer: e.target.value }))}
                placeholder="Enter answer"
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Order</Label>
              <Input
                type="number"
                value={form.order}
                onChange={(e) => setForm((p) => ({ ...p, order: parseInt(e.target.value) || 0 }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setEditId(null); setForm(emptyFAQ) }}>Cancel</Button>
            <Button className="bg-primary hover:bg-primary/90" onClick={handleSave} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editId ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* FAQ List */}
      {loading ? (
        <div className="mt-8 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      ) : faqs.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">No FAQs yet.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Question</TableHead>
                <TableHead className="hidden sm:table-cell">Type</TableHead>
                <TableHead className="hidden sm:table-cell">Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {faqs.map((faq) => (
                <TableRow key={faq.id}>
                  <TableCell className="max-w-xs truncate font-medium">
                    {faq.question}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {courseLabel(faq.courseType)}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    {faq.order}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(faq)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteId(faq.id)}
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
            <DialogTitle>Delete FAQ</DialogTitle>
            <DialogDescription className="sr-only">Confirm deletion of this FAQ item</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this FAQ?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
