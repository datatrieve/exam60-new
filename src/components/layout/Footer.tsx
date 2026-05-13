'use client'

import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { ENROLL_URL } from '@/lib/constants'

const footerLinks = {
  courses: [
    { label: 'CSEET Test Series', page: 'cseet' as const },
    { label: 'CS Executive Test Series', page: 'cs-executive' as const },
    { label: 'CS Professional Test Series', page: 'cs-professional' as const },
  ],
  resources: [
    { label: 'Reviews', page: 'reviews' as const },
    { label: 'FAQs', page: 'faqs' as const },
    { label: 'Blog', page: 'blog' as const },
  ],
  company: [
    { label: 'About Us', page: 'home' as const },
    { label: 'Contact', page: 'home' as const },
  ],
}

export default function Footer() {
  const { navigate } = useAppStore()

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Mission CS
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              India&apos;s #1 CS Test Series platform designed by All India
              Rankers. Trusted by 20,000+ students for their Company Secretary
              exam preparation.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Courses
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.courses.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>support@missioncstestseries.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Mission CS Test Series. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={ENROLL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
