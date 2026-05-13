'use client'

import { motion } from 'framer-motion'
import { Check, Star, GitCompareArrows, Tag, Sparkles } from 'lucide-react'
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
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        plan.isPopular
          ? 'border-primary shadow-lg shadow-primary/10 scale-[1.02] lg:scale-105'
          : 'border-border hover:border-primary/30'
      }`}
    >
      {/* Popular plan: animated gradient border */}
      {plan.isPopular && (
        <div className="pointer-events-none absolute -inset-[2px] rounded-2xl" aria-hidden="true">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary opacity-20 blur-sm" style={{
            animation: 'border-gradient-spin 4s ease infinite',
            backgroundSize: '300% 300%',
          }} />
        </div>
      )}

      {/* Popular plan: gradient background overlay */}
      {plan.isPopular && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      )}

      {/* Most Popular animated tag */}
      {plan.isPopular && (
        <div className="absolute right-0 top-0 z-10">
          <motion.div
            initial={{ scale: 0.8, x: 10 }}
            animate={{ scale: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="tag-glow-pulse bg-gradient-to-r from-primary to-emerald-600 px-4 py-1.5 text-xs font-bold text-primary-foreground rounded-bl-xl flex items-center gap-1.5 shadow-md"
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
            >
              <Sparkles className="h-3.5 w-3.5 fill-current" />
            </motion.div>
            Most Popular
          </motion.div>
        </div>
      )}

      {/* Discount badge */}
      {hasDiscount && (
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
        >
          <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground font-bold shadow-sm gap-1">
            <Tag className="h-3 w-3" />
            Save {discountPercent}%
          </Badge>
        </motion.div>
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
            <motion.span
              className="text-lg text-muted-foreground line-through"
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              ₹{plan.originalPrice.toLocaleString('en-IN')}
            </motion.span>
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
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                  plan.isPopular ? 'bg-primary text-primary-foreground' : 'bg-primary/10'
                }`}
                whileHover={{
                  scale: 1.3,
                }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 + 0.15, type: 'spring', stiffness: 200 }}
                >
                  <Check className="check-pop h-3 w-3" />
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
          <Button className={`focus-ring micro-interaction btn-shine w-full shadow-md transition-all duration-200 text-primary-foreground ${
            plan.isPopular
              ? 'bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25'
              : 'bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20'
          }`}>
            Enroll Now
          </Button>
        </a>
        <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Button variant="outline" className="micro-interaction focus-ring w-full transition-all duration-200 hover:shadow-sm hover:border-primary/30">
            Download Schedule
          </Button>
        </a>
        <Button
          variant="ghost"
          size="sm"
          className="micro-interaction w-full gap-2 text-muted-foreground hover:text-primary"
          onClick={handleComparePlans}
        >
          <GitCompareArrows className="h-4 w-4" />
          Compare Plans
        </Button>
      </div>
    </div>
  )
}
