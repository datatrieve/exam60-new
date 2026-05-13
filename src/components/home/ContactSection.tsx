'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  Loader2,
  Check,
  AlertCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[6-9]\d{9}$/.test(val.replace(/\s/g, '')),
      'Please enter a valid 10-digit Indian phone number'
    ),
  course: z.string().min(1, 'Please select a course interest'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'support@missioncstestseries.com',
    href: 'mailto:support@missioncstestseries.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with us on WhatsApp',
    href: 'https://wa.me/919876543210',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'India',
    href: undefined,
  },
]

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      course: '',
      message: '',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (res.ok && result.success) {
        setSuccess(true)
        toast.success('Message sent successfully! We\'ll get back to you soon.')
        setTimeout(() => {
          setSuccess(false)
          reset()
        }, 4000)
      } else {
        const errorMsg = result.errors?.join(', ') || 'Something went wrong. Please try again.'
        toast.error(errorMsg)
      }
    } catch {
      toast.error('Network error. Please check your connection and try again.')
    }
    setSubmitting(false)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/5 py-16 sm:py-20">
      {/* World map pattern background */}
      <div className="absolute inset-0 world-map-pattern" />

      {/* Decorative elements */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Have questions about our test series? Need help choosing the right plan?
            We&apos;re here to help you succeed in your CS journey.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">
          {/* Contact Form with animated gradient border */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="animated-gradient-border rounded-2xl">
              <Card className="border-border/60 shadow-lg shadow-primary/5 rounded-2xl">
                <CardContent className="p-6 sm:p-8">
                  <AnimatePresence mode="wait">
                    {success ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center gap-4 py-12"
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
                            <Check className="h-8 w-8 text-primary" />
                          </motion.div>
                        </motion.div>
                        <p className="text-lg font-semibold text-foreground">Message Sent!</p>
                        <p className="text-sm text-muted-foreground text-center">
                          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                      >
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="contact-name">Name *</Label>
                            <Input
                              id="contact-name"
                              {...register('name')}
                              placeholder="Your full name"
                              className={`focus-ring ${errors.name ? 'border-destructive' : ''}`}
                            />
                            {errors.name && (
                              <p className="flex items-center gap-1 text-xs text-destructive">
                                <AlertCircle className="h-3 w-3" />
                                {errors.name.message}
                              </p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contact-email">Email *</Label>
                            <Input
                              id="contact-email"
                              type="email"
                              {...register('email')}
                              placeholder="you@example.com"
                              className={`focus-ring ${errors.email ? 'border-destructive' : ''}`}
                            />
                            {errors.email && (
                              <p className="flex items-center gap-1 text-xs text-destructive">
                                <AlertCircle className="h-3 w-3" />
                                {errors.email.message}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="contact-phone">Phone (optional)</Label>
                            <Input
                              id="contact-phone"
                              type="tel"
                              {...register('phone')}
                              placeholder="+91 XXXXX XXXXX"
                              className={`focus-ring ${errors.phone ? 'border-destructive' : ''}`}
                            />
                            {errors.phone && (
                              <p className="flex items-center gap-1 text-xs text-destructive">
                                <AlertCircle className="h-3 w-3" />
                                {errors.phone.message}
                              </p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contact-course">Course Interest *</Label>
                            <Select onValueChange={(val) => {
                              // register course manually since Select doesn't work with register directly
                              const event = { target: { value: val, name: 'course' } }
                              register('course').onChange(event)
                            }}>
                              <SelectTrigger id="contact-course" className={`focus-ring ${errors.course ? 'border-destructive' : ''}`}>
                                <SelectValue placeholder="Select a course" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="cseet">CSEET</SelectItem>
                                <SelectItem value="cs-executive">CS Executive</SelectItem>
                                <SelectItem value="cs-professional">CS Professional</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            {errors.course && (
                              <p className="flex items-center gap-1 text-xs text-destructive">
                                <AlertCircle className="h-3 w-3" />
                                {errors.course.message}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-message">Message *</Label>
                          <Textarea
                            id="contact-message"
                            {...register('message')}
                            placeholder="Tell us how we can help you..."
                            rows={5}
                            className={`focus-ring ${errors.message ? 'border-destructive' : ''}`}
                          />
                          {errors.message && (
                            <p className="flex items-center gap-1 text-xs text-destructive">
                              <AlertCircle className="h-3 w-3" />
                              {errors.message.message}
                            </p>
                            )}
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          disabled={submitting}
                          className="focus-ring w-full gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:from-emerald-700 hover:to-emerald-600 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Info Cards */}
            <div className="space-y-3">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
                >
                  <Card className="shine-effect group border-border/60 transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5">
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <item.icon className="h-5 w-5" />
                        <span className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 animate-ring-pulse" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-muted-foreground">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="focus-ring truncate text-sm font-medium text-foreground transition-colors hover:text-primary"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Map Placeholder */}
            <Card className="overflow-hidden border-border/60 transition-all hover:border-primary/20 hover:shadow-md hover:shadow-primary/5">
              <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
                <div className="absolute inset-0 world-map-pattern opacity-50" />
                <div className="relative text-center">
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <MapPin className="mx-auto h-8 w-8 text-primary/40" />
                  </motion.div>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    India
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    Serving students nationwide
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
