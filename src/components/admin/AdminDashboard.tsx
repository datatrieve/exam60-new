'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { FileText, HelpCircle, Star, Shield, ArrowRight, Lock, Users, BarChart3, Calendar, Activity, LayoutDashboard } from 'lucide-react'
import { useAppStore, type Page } from '@/lib/store'

interface StatCard {
  label: string
  value: number | string
  icon: React.ElementType
  page?: Page
  sublabel?: string
}

interface BlogPost {
  id: string
  title: string
  slug: string
  status: string
  createdAt: string
}

const monthlyEnrollments = [
  { month: 'Jan', count: 85 },
  { month: 'Feb', count: 120 },
  { month: 'Mar', count: 95 },
  { month: 'Apr', count: 140 },
  { month: 'May', count: 180 },
  { month: 'Jun', count: 165 },
  { month: 'Jul', count: 200 },
  { month: 'Aug', count: 175 },
  { month: 'Sep', count: 220 },
  { month: 'Oct', count: 190 },
  { month: 'Nov', count: 250 },
  { month: 'Dec', count: 280 },
]

const navItems = [
  { label: 'Overview', id: 'overview' },
  { label: 'Performance', id: 'performance' },
  { label: 'Activity', id: 'activity' },
  { label: 'Stats', id: 'stats' },
  { label: 'Actions', id: 'actions' },
]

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
  const [recentBlogs, setRecentBlogs] = useState<BlogPost[]>([])
  const [loadingStats, setLoadingStats] = useState(true)
  const [activeSection, setActiveSection] = useState('overview')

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
        if (Array.isArray(blogs)) {
          setRecentBlogs(blogs.slice(0, 5))
        }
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

  const quickStats: StatCard[] = [
    { label: 'Total Students', value: '20,000+', icon: Users, sublabel: 'Across all courses' },
    { label: 'Active Test Series', value: 3, icon: Activity, sublabel: 'CSEET, Executive, Professional' },
    { label: 'Total Reviews', value: stats.reviews, icon: Star, page: 'admin-reviews', sublabel: 'Verified student reviews' },
    { label: 'Blog Posts', value: stats.blogs, icon: FileText, page: 'admin-blogs', sublabel: 'Published articles' },
  ]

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

  const maxCount = Math.max(...monthlyEnrollments.map((m) => m.count))

  const scrollToSection = (id: string) => {
    setActiveSection(id)
    const el = document.getElementById(`admin-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Gradient Header Banner */}
      <div className="relative -mx-4 -mt-12 mb-10 overflow-hidden bg-gradient-to-br from-primary via-emerald-700 to-emerald-900 px-4 py-10 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 lg:py-14">
        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }} />
        <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white sm:text-3xl">Dashboard</h1>
            </div>
            <p className="mt-1 text-sm text-emerald-100/80">Manage your content and monitor performance</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              sessionStorage.removeItem('admin-auth')
              setAuthenticated(false)
            }}
            className="border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
          >
            Logout
          </Button>
        </div>

        {/* Side navigation indicator */}
        <div className="relative mt-8 flex gap-1 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
                activeSection === item.id
                  ? 'bg-white/20 text-white'
                  : 'text-emerald-100/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div id="admin-overview" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loadingStats
          ? Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))
          : quickStats.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card
                    className={`glass cursor-pointer transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 ${
                      !card.page ? 'cursor-default' : ''
                    }`}
                    onClick={() => card.page && navigate(card.page)}
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <p className="text-2xl font-bold text-foreground">{card.value}</p>
                      </div>
                      <p className="mt-2 text-sm font-medium text-foreground">{card.label}</p>
                      {card.sublabel && (
                        <p className="mt-0.5 text-xs text-muted-foreground">{card.sublabel}</p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
      </div>

      {/* Performance Overview + Recent Activity */}
      <div id="admin-performance" className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        {/* Performance Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-foreground">Performance Overview</h2>
          <p className="mt-1 text-sm text-muted-foreground">Monthly enrollments (2024)</p>
          <Card className="mt-4">
            <CardContent className="p-5">
              <div className="flex items-end gap-2" style={{ height: '180px' }}>
                {monthlyEnrollments.map((m) => {
                  const isHighest = m.count === maxCount
                  return (
                    <div
                      key={m.month}
                      className="group relative flex flex-1 flex-col items-center gap-1"
                    >
                      {/* Hover tooltip */}
                      <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                        {m.count} enrollments
                        <div className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-foreground" />
                      </div>
                      <div
                        className={`w-full rounded-t-md transition-all duration-300 hover:brightness-110 ${
                          isHighest
                            ? 'bg-gradient-to-t from-primary to-emerald-400 shadow-sm shadow-primary/20'
                            : 'bg-gradient-to-t from-primary/70 to-primary/50 hover:from-primary hover:to-primary'
                        }`}
                        style={{
                          height: `${(m.count / maxCount) * 150}px`,
                          minHeight: '8px',
                        }}
                      />
                      <span className="text-[10px] text-muted-foreground">{m.month}</span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          id="admin-activity"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          <p className="mt-1 text-sm text-muted-foreground">Latest blog posts</p>
          <Card className="mt-4">
            <CardContent className="divide-y divide-border p-0">
              {loadingStats
                ? Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 px-5 py-3">
                      <Skeleton className="h-8 w-8 rounded-lg" />
                      <div className="flex-1 space-y-1">
                        <Skeleton className="h-3.5 w-3/4" />
                        <Skeleton className="h-3 w-1/3" />
                      </div>
                    </div>
                  ))
                : recentBlogs.length === 0
                  ? (
                      <div className="px-5 py-8 text-center text-sm text-muted-foreground">
                        No blog posts yet
                      </div>
                    )
                  : recentBlogs.map((blog) => (
                      <button
                        key={blog.id}
                        onClick={() => navigate('admin-blog-edit', blog.slug)}
                        className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                          <FileText className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {blog.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(blog.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            blog.status === 'published'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                          }`}
                        >
                          {blog.status}
                        </span>
                      </button>
                    ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <div id="admin-stats" className="mt-10 grid gap-6 sm:grid-cols-3">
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
                  transition={{ delay: i * 0.1 + 0.5 }}
                >
                  <Card
                    className="glass cursor-pointer transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                    onClick={() => navigate(card.page)}
                  >
                    <CardContent className="flex items-center gap-4 p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary">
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
      <div id="admin-actions" className="mt-10">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {actions.map((action) => (
            <motion.button
              key={action.label}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(action.page)}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm font-medium text-foreground transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
            >
              {action.label}
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
