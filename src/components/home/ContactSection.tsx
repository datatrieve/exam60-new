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
  Sparkles,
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
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 dotted-pattern pointer-events-none" />
      {/* World map pattern background */}
      <div className="absolute inset-0 world-map-pattern pointer-events-none" />

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/4 -left-32 h-64 w-64 rounded-full bg-accent/8 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-20 right-1/4 h-48 w-48 rounded-full bg-primary/4 blur-3xl"
      />
      {/* Floating sparkle elements */}
      <motion.div
        animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 left-1/4 glow-dot"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 0.8, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-32 right-1/3 glow-dot"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <MessageCircle className="h-4 w-4" />
            We&apos;d love to hear from you
          </div>
          <h2 className="text-shadow-primary text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Have questions about our test series? Need help choosing the right plan?
            We&apos;re here to help you succeed in your CS journey.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">
          {/* Contact Form with glass-card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="glass-card rounded-2xl">
              <Card className="border-0 shadow-none bg-transparent rounded-2xl">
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
                            <Label htmlFor="contact-name" className="text-sm font-medium">Name *</Label>
                            <Input
                              id="contact-name"
                              {...register('name')}
                              placeholder="Your full name"
                              className={`input-animated h-11 transition-all duration-300 ${errors.name ? 'border-destructive' : ''}`}
                            />
                            {errors.name && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-1 text-xs text-destructive"
                              >
                                <AlertCircle className="h-3 w-3" />
                                {errors.name.message}
                              </motion.p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contact-email" className="text-sm font-medium">Email *</Label>
                            <Input
                              id="contact-email"
                              type="email"
                              {...register('email')}
                              placeholder="you@example.com"
                              className={`input-animated h-11 transition-all duration-300 ${errors.email ? 'border-destructive' : ''}`}
                            />
                            {errors.email && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-1 text-xs text-destructive"
                              >
                                <AlertCircle className="h-3 w-3" />
                                {errors.email.message}
                              </motion.p>
                            )}
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="contact-phone" className="text-sm font-medium">Phone (optional)</Label>
                            <Input
                              id="contact-phone"
                              type="tel"
                              {...register('phone')}
                              placeholder="+91 XXXXX XXXXX"
                              className={`input-animated h-11 transition-all duration-300 ${errors.phone ? 'border-destructive' : ''}`}
                            />
                            {errors.phone && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-1 text-xs text-destructive"
                              >
                                <AlertCircle className="h-3 w-3" />
                                {errors.phone.message}
                              </motion.p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contact-course" className="text-sm font-medium">Course Interest *</Label>
                            <Select onValueChange={(val) => {
                              const event = { target: { value: val, name: 'course' } }
                              register('course').onChange(event)
                            }}>
                              <SelectTrigger id="contact-course" className={`input-animated h-11 transition-all duration-300 ${errors.course ? 'border-destructive' : ''}`}>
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
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-1 text-xs text-destructive"
                              >
                                <AlertCircle className="h-3 w-3" />
                                {errors.course.message}
                              </motion.p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-message" className="text-sm font-medium">Message *</Label>
                          <Textarea
                            id="contact-message"
                            {...register('message')}
                            placeholder="Tell us how we can help you..."
                            rows={5}
                            className={`input-animated transition-all duration-300 ${errors.message ? 'border-destructive' : ''}`}
                          />
                          {errors.message && (
                            <motion.p
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center gap-1 text-xs text-destructive"
                            >
                              <AlertCircle className="h-3 w-3" />
                              {errors.message.message}
                            </motion.p>
                            )}
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          disabled={submitting}
                          className="btn-shine focus-ring w-full gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:from-emerald-700 hover:to-emerald-600 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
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
                              <Sparkles className="h-3.5 w-3.5 opacity-60" />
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
                  <Card className="shine-effect ripple-effect group cursor-pointer border-border/60 transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5">
                    <CardContent className="flex items-center gap-4 p-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                      >
                        <item.icon className="h-5 w-5" />
                        <span className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 animate-ring-pulse" />
                      </motion.div>
                      <div className="min-w-0 flex-1">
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
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}
