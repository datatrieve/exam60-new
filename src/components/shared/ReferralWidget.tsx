'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Gift,
  Copy,
  Check,
  Share2,
  Users,
  Sparkles,
  Heart,
  BookOpen,
  IndianRupee,
  MessageCircle,
} from 'lucide-react'
import { toast } from 'sonner'

const STORAGE_KEY = 'missioncs-referral'

interface ReferralData {
  code: string
  referralCount: number
  createdAt: string
}

function generateCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = 'MCS-'
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

function loadReferralData(): ReferralData {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) return JSON.parse(data)
  } catch {
    // ignore
  }
  return {
    code: generateCode(),
    referralCount: 0,
    createdAt: new Date().toISOString(),
  }
}

function saveReferralData(data: ReferralData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}

const REFERRAL_BENEFITS = [
  {
    icon: <IndianRupee className="h-5 w-5 text-emerald-500" />,
    title: '₹100 Cashback',
    description: 'Get ₹100 cashback for each friend who enrolls',
  },
  {
    icon: <BookOpen className="h-5 w-5 text-blue-500" />,
    title: 'Free Mock Test',
    description: 'Earn a free mock test for every 3 referrals',
  },
  {
    icon: <Heart className="h-5 w-5 text-red-500" />,
    title: 'Premium Access',
    description: 'Get 1 month premium access at 10 referrals',
  },
  {
    icon: <Sparkles className="h-5 w-5 text-amber-500" />,
    title: 'Exclusive Resources',
    description: 'Access to exclusive study materials at 25 referrals',
  },
]

const MILESTONES = [
  { count: 5, reward: 'Study Planner Premium', unlocked: false },
  { count: 10, reward: '1-Month Free Access', unlocked: false },
  { count: 25, reward: 'Exclusive Resources Pack', unlocked: false },
  { count: 50, reward: 'Lifetime Gold Membership', unlocked: false },
]

export default function ReferralWidget() {
  const [referralData, setReferralData] = useState<ReferralData>({
    code: 'MCS-XXXXXX',
    referralCount: 0,
    createdAt: new Date().toISOString(),
  })

  useEffect(() => {
    // Load from localStorage after hydration to avoid mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate mount-only localStorage hydration
    setReferralData(loadReferralData())
  }, [])
  const [copied, setCopied] = useState(false)

  const referralLink = typeof window !== 'undefined'
    ? `${window.location.origin}${window.location.pathname}?ref=${referralData.code}`
    : `https://missioncstestseries.com?ref=${referralData.code}`

  const copyCode = useCallback(() => {
    navigator.clipboard.writeText(referralData.code).then(() => {
      setCopied(true)
      toast.success('Referral code copied!')
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {
      toast.error('Failed to copy. Please copy manually.')
    })
  }, [referralData.code])

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(referralLink).then(() => {
      toast.success('Referral link copied!')
    }).catch(() => {
      toast.error('Failed to copy link.')
    })
  }, [referralLink])

  const shareWhatsApp = useCallback(() => {
    const text = `🎓 Join Mission CS Test Series and ace your CS exams! Use my referral code: ${referralData.code}\n\nEnroll now: ${referralLink}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }, [referralData.code, referralLink])

  const shareGeneric = useCallback(() => {
    if (navigator.share) {
      navigator.share({
        title: 'Mission CS Test Series - Referral',
        text: `Join Mission CS Test Series! Use my code: ${referralData.code}`,
        url: referralLink,
      }).catch(() => {
        // User cancelled or not supported
      })
    } else {
      copyLink()
    }
  }, [referralData.code, referralLink, copyLink])

  const simulateReferral = useCallback(() => {
    const updated = {
      ...referralData,
      referralCount: referralData.referralCount + 1,
    }
    setReferralData(updated)
    saveReferralData(updated)
    toast.success('🎉 Referral count updated! (Demo)')
  }, [referralData])

  const regenerateCode = useCallback(() => {
    const updated = { ...referralData, code: generateCode() }
    setReferralData(updated)
    saveReferralData(updated)
    toast.success('New referral code generated!')
  }, [referralData])

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10"
          >
            <Gift className="h-7 w-7 text-amber-500" />
          </motion.div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Refer & Earn
          </h2>
          <p className="mt-2 text-muted-foreground">
            Share Mission CS with friends and earn exciting rewards!
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Referral Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-amber-200 bg-gradient-to-br from-amber-50/80 via-card to-amber-50/30 dark:border-amber-900/50 dark:from-amber-950/20">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  <h3 className="text-lg font-bold text-foreground">Your Referral Code</h3>
                </div>

                {/* Code Display */}
                <div className="flex items-center gap-3 rounded-xl border-2 border-dashed border-amber-300 bg-white p-4 dark:border-amber-800 dark:bg-black/30">
                  <div className="flex-1 text-center">
                    <p className="text-2xl font-extrabold tracking-widest text-foreground sm:text-3xl">
                      {referralData.code}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">Share this code with friends</p>
                  </div>
                  <button
                    onClick={copyCode}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 transition-colors hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-400 dark:hover:bg-amber-900/60"
                    aria-label="Copy referral code"
                  >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                  </button>
                </div>

                {/* Stats */}
                <div className="mt-4 flex items-center justify-between rounded-lg bg-muted/50 p-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{referralData.referralCount} Referrals</span>
                  </div>
                  <button
                    onClick={regenerateCode}
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Regenerate Code
                  </button>
                </div>

                {/* Share Buttons */}
                <div className="mt-4 flex gap-2">
                  <Button onClick={shareWhatsApp} className="flex-1 gap-2 bg-emerald-500 hover:bg-emerald-600" size="sm">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </Button>
                  <Button onClick={shareGeneric} variant="outline" className="flex-1 gap-2" size="sm">
                    <Share2 className="h-4 w-4" />
                    Share Link
                  </Button>
                  <Button onClick={copyLink} variant="outline" size="sm" className="gap-1">
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Demo button */}
                <Button
                  onClick={simulateReferral}
                  variant="ghost"
                  size="sm"
                  className="mt-2 w-full text-xs text-muted-foreground"
                >
                  + Simulate a referral (Demo)
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
              <Gift className="h-4 w-4 text-primary" />
              Referral Benefits
            </h3>
            <div className="space-y-3">
              {REFERRAL_BENEFITS.map((benefit, i) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <Card className="transition-all hover:border-primary/30 hover:shadow-sm">
                    <CardContent className="flex items-start gap-3 p-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                        {benefit.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{benefit.title}</p>
                        <p className="text-xs text-muted-foreground">{benefit.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-foreground">
                <Sparkles className="h-4 w-4 text-amber-500" />
                Referral Milestones
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {MILESTONES.map((milestone) => {
                  const isUnlocked = referralData.referralCount >= milestone.count
                  const progress = Math.min(100, (referralData.referralCount / milestone.count) * 100)
                  return (
                    <div
                      key={milestone.count}
                      className={`relative overflow-hidden rounded-xl border p-4 text-center transition-all ${
                        isUnlocked
                          ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/20'
                          : 'border-border bg-card'
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-center gap-2">
                        <span className={`text-2xl font-extrabold ${isUnlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground'}`}>
                          {milestone.count}
                        </span>
                        <Users className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="text-xs font-semibold text-foreground">{milestone.reward}</p>
                      {!isUnlocked && (
                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary/60 transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                      {isUnlocked && (
                        <Badge className="mt-2 bg-emerald-500 hover:bg-emerald-600">
                          <Check className="mr-1 h-3 w-3" /> Unlocked
                        </Badge>
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
