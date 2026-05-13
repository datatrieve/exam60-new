'use client'

import { motion } from 'framer-motion'
import { Check, Star, GitCompareArrows, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ENROLL_URL, SCHEDULE_URL } from '@/lib/constants'
import { type PlanData } from '@/lib/constants'
import { useAppStore } from '@/lib/store'

interface PricingCardProps {
  plan: PlanData
  courseTitle: string
}

export default function PricingCard({ plan }: PricingCardProps) {
  const { navigate } = useAppStore()
  const hasDiscount = plan.originalPrice && plan.originalPrice > plan.price
  const discountPercent = hasDiscount
    ? Math.round(((plan.originalPrice! - plan.price) / plan.originalPrice!) * 100)
    : 0

  const handleComparePlans = () => {
    navigate('home')
    setTimeout(() => {
      const el = document.getElementById('compare-plans-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
      }
    }, 300)
  }

  return (
    <div
      className={`shine-effect group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:shadow-xl ${
        plan.isPopular
          ? 'border-primary shadow-lg shadow-primary/10 scale-[1.02] lg:scale-105'
          : 'border-border hover:border-primary/30'
      }`}
    >
      {/* Popular plan: gradient background overlay */}
      {plan.isPopular && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      )}

      {/* Best Seller ribbon */}
      {plan.isPopular && (
        <div className="absolute right-0 top-0 z-10">
          <div className="bg-gradient-to-r from-primary to-emerald-600 px-4 py-1.5 text-xs font-bold text-primary-foreground rounded-bl-xl flex items-center gap-1.5 shadow-md">
            <Star className="h-3.5 w-3.5 fill-current" />
            Best Seller
          </div>
        </div>
      )}

      {/* Discount badge */}
      {hasDiscount && (
        <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground font-bold shadow-sm gap-1">
          <Tag className="h-3 w-3" />
          Save {discountPercent}%
        </Badge>
      )}

      <div className="relative flex-1 p-6 pt-8">
        {/* Plan name */}
        <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>

        {/* Price */}
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-4xl font-extrabold text-foreground">
            ₹{plan.price.toLocaleString('en-IN')}
          </span>
          {plan.originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              ₹{plan.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          One-time payment, lifetime access
        </p>

        {/* Features with staggered scroll-in animation */}
        <ul className="mt-6 space-y-3">
          {plan.features.map((feature, idx) => (
            <motion.li
              key={feature}
              className="flex items-start gap-2.5"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
            >
              <motion.div
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-200"
                whileHover={{
                  scale: 1.3,
                  backgroundColor: 'var(--primary)',
                }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 + 0.15, type: 'spring', stiffness: 200 }}
                >
                  <Check className="h-3 w-3 text-primary group-hover:text-primary-foreground" />
                </motion.div>
              </motion.div>
              <span className="text-sm text-muted-foreground">{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* CTAs */}
      <div className="relative space-y-2 border-t border-border p-6">
        <a href={ENROLL_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Button className="focus-ring w-full bg-primary shadow-md shadow-primary/20 transition-all duration-200 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 text-primary-foreground">
            Enroll Now
          </Button>
        </a>
        <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Button variant="outline" className="focus-ring w-full transition-all duration-200 hover:shadow-sm hover:border-primary/30">
            Download Schedule
          </Button>
        </a>
        <Button
          variant="ghost"
          size="sm"
          className="w-full gap-2 text-muted-foreground hover:text-primary"
          onClick={handleComparePlans}
        >
          <GitCompareArrows className="h-4 w-4" />
          Compare Plans
        </Button>
      </div>
    </div>
  )
}
