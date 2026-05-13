'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Calculator,
  IndianRupee,
  Tag,
  Percent,
  Sparkles,
  Check,
  ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { COURSES } from '@/lib/constants'

const COUPONS: Record<string, { discount: number; label: string }> = {
  MISSIONCS: { discount: 15, label: '15% off' },
  EARLYBIRD: { discount: 20, label: '20% off' },
  CS2025: { discount: 10, label: '10% off' },
}

interface PlanInfo {
  name: string
  price: number
  modules: string
}

const MODULE_MAP: Record<string, PlanInfo[]> = {
  cseet: [
    { name: 'Chapterwise', price: 849, modules: '4 chapters' },
    { name: 'Unitwise', price: 3196, modules: '12 units' },
    { name: 'Full Syllabus', price: 5999, modules: 'Full syllabus' },
  ],
  'cs-executive': [
    { name: 'Module-wise', price: 1299, modules: '8 modules' },
    { name: 'Subject-wise', price: 4499, modules: '4 subjects' },
    { name: 'Full Syllabus', price: 7999, modules: 'Full syllabus' },
  ],
  'cs-professional': [
    { name: 'Module-wise', price: 1499, modules: '8 modules' },
    { name: 'Subject-wise', price: 5499, modules: '4 subjects' },
    { name: 'Full Syllabus', price: 9999, modules: 'Full syllabus' },
  ],
}

export default function PricingCalculator() {
  const [selectedCourse, setSelectedCourse] = useState('cseet')
  const [selectedPlan, setSelectedPlan] = useState('0')
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)

  const plans = MODULE_MAP[selectedCourse] || MODULE_MAP.cseet

  const courseLabel = useMemo(() => {
    const course = COURSES.find((c) => c.slug === selectedCourse)
    return course?.title || 'CSEET Test Series'
  }, [selectedCourse])

  const selectedPlanInfo = plans[Number(selectedPlan)] || plans[0]

  const calculation = useMemo(() => {
    const basePrice = selectedPlanInfo.price
    let discount = 0
    let couponLabel = ''

    if (appliedCoupon && COUPONS[appliedCoupon]) {
      discount = COUPONS[appliedCoupon].discount
      couponLabel = COUPONS[appliedCoupon].label
    }

    const discountAmount = Math.round((basePrice * discount) / 100)
    const finalPrice = basePrice - discountAmount

    return {
      basePrice,
      discountAmount,
      discount,
      couponLabel,
      finalPrice,
    }
  }, [selectedPlanInfo, appliedCoupon])

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase()
    if (COUPONS[code]) {
      setAppliedCoupon(code)
      toast.success(`Coupon applied! ${COUPONS[code].label}`)
    } else {
      toast.error('Invalid coupon code. Try MISSIONCS, EARLYBIRD, or CS2025.')
    }
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponCode('')
    toast('Coupon removed')
  }

  const handleCourseChange = (value: string) => {
    setSelectedCourse(value)
    setSelectedPlan('0')
    setAppliedCoupon(null)
    setCouponCode('')
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border bg-gradient-to-r from-primary/5 via-primary/10 to-background px-6 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Calculator className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Pricing Calculator</h3>
            <p className="text-xs text-muted-foreground">Calculate your total cost with discounts</p>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="space-y-6">
            {/* Course Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Select Course</label>
              <Select value={selectedCourse} onValueChange={handleCourseChange}>
                <SelectTrigger className="focus-ring">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cseet">CSEET Test Series</SelectItem>
                  <SelectItem value="cs-executive">CS Executive Test Series</SelectItem>
                  <SelectItem value="cs-professional">CS Professional Test Series</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Plan Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Select Plan</label>
              <div className="grid gap-3 sm:grid-cols-3">
                {plans.map((plan, i) => (
                  <button
                    key={plan.name}
                    onClick={() => setSelectedPlan(String(i))}
                    className={`focus-ring relative rounded-xl border p-4 text-left transition-all ${
                      selectedPlan === String(i)
                        ? 'border-primary bg-primary/5 shadow-sm'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    {selectedPlan === String(i) && (
                      <motion.div
                        layoutId="plan-indicator"
                        className="absolute top-2 right-2"
                        initial={false}
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="h-3 w-3" />
                        </span>
                      </motion.div>
                    )}
                    <p className="text-sm font-semibold text-foreground">{plan.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{plan.modules}</p>
                    <p className="mt-2 text-lg font-bold text-primary">
                      <IndianRupee className="inline h-4 w-4" />
                      {plan.price.toLocaleString('en-IN')}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Coupon Code */}
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                <Tag className="h-4 w-4 text-muted-foreground" />
                Discount Coupon
              </label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                      <Percent className="mr-1 h-3 w-3" />
                      {COUPONS[appliedCoupon].label}
                    </Badge>
                    <span className="text-sm font-mono font-medium text-foreground">{appliedCoupon}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRemoveCoupon}
                    className="text-xs text-muted-foreground hover:text-destructive"
                  >
                    Remove
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code (e.g. MISSIONCS)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="focus-ring flex-1"
                    onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                  />
                  <Button
                    variant="outline"
                    onClick={handleApplyCoupon}
                    disabled={!couponCode.trim()}
                    className="gap-1.5"
                  >
                    Apply
                  </Button>
                </div>
              )}
              {!appliedCoupon && (
                <p className="text-xs text-muted-foreground">
                  Try: <span className="font-mono font-medium text-foreground">MISSIONCS</span>,{' '}
                  <span className="font-mono font-medium text-foreground">EARLYBIRD</span>, or{' '}
                  <span className="font-mono font-medium text-foreground">CS2025</span>
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <motion.div
              key={`${selectedCourse}-${selectedPlan}-${appliedCoupon}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-border bg-muted/50 p-4"
            >
              <h4 className="mb-3 text-sm font-semibold text-foreground">Price Breakdown</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{courseLabel} - {selectedPlanInfo.name}</span>
                  <span className="font-medium text-foreground">
                    <IndianRupee className="inline h-3.5 w-3.5" />
                    {calculation.basePrice.toLocaleString('en-IN')}
                  </span>
                </div>

                {calculation.discount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      Discount ({calculation.discount}%)
                    </span>
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">
                      -<IndianRupee className="inline h-3.5 w-3.5" />
                      {calculation.discountAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}

                <div className="my-2 border-t border-border" />

                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary">
                    <IndianRupee className="inline h-5 w-5" />
                    {calculation.finalPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                {calculation.discount > 0 && (
                  <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3 text-emerald-500" />
                    You save <IndianRupee className="inline h-3 w-3" />
                    {calculation.discountAmount.toLocaleString('en-IN')} with this coupon!
                  </p>
                )}
              </div>
            </motion.div>

            {/* CTA */}
            <a
              href="https://missioncstestseries.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button className="w-full gap-2 bg-primary hover:bg-primary/90" size="lg">
                Enroll Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </CardContent>
      </motion.div>
    </div>
  )
}
