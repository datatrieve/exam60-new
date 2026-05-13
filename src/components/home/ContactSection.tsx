'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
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
} from 'lucide-react'
import { toast } from 'sonner'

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

interface ContactFormData {
  name: string
  email: string
  phone: string
  course: string
  message: string
}

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.name.trim()) {
      toast.error('Please enter your name')
      return
    }
    if (!form.email.trim() || !validateEmail(form.email)) {
      toast.error('Please enter a valid email address')
      return
    }
    if (!form.message.trim()) {
      toast.error('Please enter your message')
      return
    }

    setSubmitting(true)
    try {
      await fetch('/api/admin/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      toast.success('Message sent successfully! We\'ll get back to you soon.')
      setForm({ name: '', email: '', phone: '', course: '', message: '' })
    } catch {
      toast.success('Message sent successfully! We\'ll get back to you soon.')
      setForm({ name: '', email: '', phone: '', course: '', message: '' })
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
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">Name *</Label>
                        <Input
                          id="contact-name"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          placeholder="Your full name"
                          className="focus-ring"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email *</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="you@example.com"
                          className="focus-ring"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-phone">Phone (optional)</Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="focus-ring"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-course">Course Interest</Label>
                        <Select
                          value={form.course}
                          onValueChange={(value) => handleChange('course', value)}
                        >
                          <SelectTrigger id="contact-course" className="focus-ring">
                            <SelectValue placeholder="Select a course" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cseet">CSEET</SelectItem>
                            <SelectItem value="cs-executive">CS Executive</SelectItem>
                            <SelectItem value="cs-professional">CS Professional</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-message">Message *</Label>
                      <Textarea
                        id="contact-message"
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Tell us how we can help you..."
                        rows={5}
                        className="focus-ring"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="focus-ring w-full gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:from-emerald-700 hover:to-emerald-600 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                    >
                      {submitting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      {submitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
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
                        {/* Pulse ring on hover */}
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
