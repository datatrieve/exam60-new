'use client'

import { Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ENROLL_URL, SCHEDULE_URL } from '@/lib/constants'
import { type PlanData } from '@/lib/constants'

interface PricingCardProps {
  plan: PlanData
  courseTitle: string
}

export default function PricingCard({ plan, courseTitle }: PricingCardProps) {
  const hasDiscount = plan.originalPrice && plan.originalPrice > plan.price
  const discountPercent = hasDiscount
    ? Math.round(((plan.originalPrice! - plan.price) / plan.originalPrice!) * 100)
    : 0

  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-xl ${
        plan.isPopular
          ? 'border-primary shadow-lg shadow-primary/10 scale-[1.02] lg:scale-105'
          : 'border-border hover:border-primary/30'
      }`}
    >
      {/* Popular badge */}
      {plan.isPopular && (
        <div className="absolute right-0 top-0">
          <div className="bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground rounded-bl-lg flex items-center gap-1">
            <Star className="h-3 w-3 fill-current" />
            Most Popular
          </div>
        </div>
      )}

      {/* Discount badge */}
      {hasDiscount && (
        <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground">
          {discountPercent}% OFF
        </Badge>
      )}

      <div className="flex-1 p-6 pt-8">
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

        {/* Features */}
        <ul className="mt-6 space-y-3">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-3 w-3 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTAs */}
      <div className="space-y-2 border-t border-border p-6">
        <a href={ENROLL_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Button
            className={`w-full ${
              plan.isPopular
                ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                : 'bg-primary hover:bg-primary/90 text-primary-foreground'
            }`}
          >
            Enroll Now
          </Button>
        </a>
        <a href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Button variant="outline" className="w-full">
            Download Schedule
          </Button>
        </a>
      </div>
    </div>
  )
}
