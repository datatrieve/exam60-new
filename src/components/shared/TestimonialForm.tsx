'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Star, Loader2, Upload, MessageSquareHeart } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

const courses = ['CSEET', 'CS Executive', 'CS Professional']

export default function TestimonialForm() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [email, setEmail] = useState('')
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !course || rating === 0 || !review.trim()) {
      toast({
        title: 'Please fill all required fields',
        description: 'Name, email, course, rating, and review are required.',
        variant: 'destructive',
      })
      return
    }

    if (!email.includes('@')) {
      toast({
        title: 'Invalid email',
        description: 'Please enter a valid email address.',
        variant: 'destructive',
      })
      return
    }

    if (review.trim().length < 10) {
      toast({
        title: 'Review too short',
        description: 'Please write at least 10 characters.',
        variant: 'destructive',
      })
      return
    }

    setSubmitting(true)
    try {
      // Submit to testimonials API
      await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          courseType: course,
          rating,
          review: review.trim(),
        }),
      })

      // Also submit as a review for admin approval
      await fetch('/api/admin/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: name.trim(),
          courseType: course.toLowerCase().replace(' ', '-'),
          rating,
          reviewBody: review.trim(),
          isFeatured: false,
        }),
      })

      setSuccess(true)
      toast({
        title: 'Thank you for your review! 🎉',
        description: 'Your testimonial has been submitted and will appear after approval.',
      })

      setTimeout(() => {
        setName('')
        setEmail('')
        setCourse('')
        setRating(0)
        setReview('')
        setPhoto(null)
        setSuccess(false)
        setOpen(false)
      }, 2000)
    } catch {
      toast({
        title: 'Something went wrong',
        description: 'Please try again later.',
        variant: 'destructive',
      })
    }
    setSubmitting(false)
  }

  const reset = () => {
    setName('')
    setEmail('')
    setCourse('')
    setRating(0)
    setReview('')
    setPhoto(null)
    setSuccess(false)
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset() }}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="focus-ring gap-2 border-primary/30 text-primary hover:bg-primary/10"
        >
          <MessageSquareHeart className="h-5 w-5" />
          Share Your Experience
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <MessageSquareHeart className="h-5 w-5 text-primary" />
            Share Your Experience
          </DialogTitle>
          <DialogDescription>
            Tell other students about your experience with Mission CS Test Series.
            Your review helps future aspirants make informed decisions.
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center gap-4 py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <span className="text-3xl">🎉</span>
                </motion.div>
              </motion.div>
              <p className="text-lg font-semibold text-foreground">Thank You!</p>
              <p className="text-sm text-muted-foreground text-center">
                Your testimonial has been submitted successfully and will appear after approval.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label htmlFor="testimonial-name">Full Name *</Label>
                <Input
                  id="testimonial-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="focus-ring"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="testimonial-email">Email *</Label>
                <Input
                  id="testimonial-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="focus-ring"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="testimonial-course">Course *</Label>
                <Select value={course} onValueChange={setCourse}>
                  <SelectTrigger id="testimonial-course" className="focus-ring">
                    <SelectValue placeholder="Select your course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Rating *</Label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-transform hover:scale-110"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`h-7 w-7 transition-colors ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground/30'
                        }`}
                      />
                    </button>
                  ))}
                  {rating > 0 && (
                    <span className="ml-2 self-center text-sm font-medium text-muted-foreground">
                      {rating}/5
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="testimonial-review">Your Review *</Label>
                <Textarea
                  id="testimonial-review"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Share your experience with Mission CS Test Series..."
                  rows={4}
                  className="focus-ring"
                />
                <p className="text-xs text-muted-foreground">
                  {review.length < 10 ? `${10 - review.length} more characters needed` : '✓ Minimum reached'}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="testimonial-photo">Photo (optional)</Label>
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="testimonial-photo"
                    className="focus-ring flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-muted/50 px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted"
                  >
                    <Upload className="h-4 w-4" />
                    {photo ? photo.name : 'Upload photo'}
                  </label>
                  <input
                    id="testimonial-photo"
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="focus-ring w-full gap-2 bg-primary shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <MessageSquareHeart className="h-4 w-4" />
                )}
                {submitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
