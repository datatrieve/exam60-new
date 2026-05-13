'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { FileText, HelpCircle, Star, Shield, ArrowRight, Lock } from 'lucide-react'
import { useAppStore, type Page } from '@/lib/store'

interface StatCard {
  label: string
  value: number | string
  icon: React.ElementType
  page: Page
}

export default function AdminDashboard() {
  const { navigate } = useAppStore()
  const [authenticated, setAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('admin-auth') === 'true'
    }
    return false
  })
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [stats, setStats] = useState<{ blogs: number; faqs: number; reviews: number }>({
    blogs: 0,
    faqs: 0,
    reviews: 0,
  })
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    if (!authenticated) return
    Promise.all([
      fetch('/api/blogs').then((r) => r.json()).catch(() => []),
      fetch('/api/faqs').then((r) => r.json()).catch(() => []),
      fetch('/api/reviews').then((r) => r.json()).catch(() => []),
    ])
      .then(([blogs, faqs, reviews]) => {
        setStats({
          blogs: Array.isArray(blogs) ? blogs.length : 0,
          faqs: Array.isArray(faqs) ? faqs.length : 0,
          reviews: Array.isArray(reviews) ? reviews.length : 0,
        })
      })
      .finally(() => setLoadingStats(false))
  }, [authenticated])

  const handleLogin = () => {
    if (password === 'admin123') {
      setAuthenticated(true)
      sessionStorage.setItem('admin-auth', 'true')
      setError('')
    } else {
      setError('Incorrect password')
    }
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm space-y-6"
        >
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter the admin password to continue
            </p>
          </div>
          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button onClick={handleLogin} className="w-full bg-primary hover:bg-primary/90">
              Login
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  const cards: StatCard[] = [
    { label: 'Total Blogs', value: stats.blogs, icon: FileText, page: 'admin-blogs' },
    { label: 'Total FAQs', value: stats.faqs, icon: HelpCircle, page: 'admin-faqs' },
    { label: 'Total Reviews', value: stats.reviews, icon: Star, page: 'admin-reviews' },
  ]

  const actions = [
    { label: 'Manage Blogs', page: 'admin-blogs' as Page },
    { label: 'Manage FAQs', page: 'admin-faqs' as Page },
    { label: 'Manage Reviews', page: 'admin-reviews' as Page },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Manage your content</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            sessionStorage.removeItem('admin-auth')
            setAuthenticated(false)
          }}
        >
          Logout
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {loadingStats
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))
          : cards.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card
                    className="cursor-pointer border-border transition-all hover:border-primary/30 hover:shadow-md"
                    onClick={() => navigate(card.page)}
                  >
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {card.label}
                        </p>
                        <p className="text-3xl font-bold text-foreground">
                          {card.value}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {actions.map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.page)}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm font-medium text-foreground transition-all hover:border-primary/30 hover:shadow-sm"
            >
              {action.label}
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
