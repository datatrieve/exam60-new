'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GraduationCap,
  Lock,
  Globe,
  Mail,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Sparkles,
  Shield,
  Rocket,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useAppStore } from '@/lib/store'
import { toast } from 'sonner'

const TOTAL_STEPS = 4

const stepVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
}

export default function SetupWizard() {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [setupDone, setSetupDone] = useState(false)
  const navigate = useAppStore((s) => s.navigate)

  // Form state
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [siteName, setSiteName] = useState('Mission CS Test Series')
  const [adminEmail, setAdminEmail] = useState('admin@missioncs.com')

  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    checkSetup()
  }, [])

  const checkSetup = async () => {
    try {
      const res = await fetch('/api/setup')
      const data = await res.json()
      if (data.setupComplete) {
        setSetupDone(true)
      }
    } catch {
      // If error, show the wizard
    } finally {
      setChecking(false)
    }
  }

  const goNext = () => {
    if (currentStep === 1) {
      if (!validatePassword()) return
    }
    if (currentStep === 2) {
      if (!validateSiteConfig()) return
    }
    setDirection(1)
    setCurrentStep((prev) => prev + 1)
  }

  const goBack = () => {
    setDirection(-1)
    setCurrentStep((prev) => prev - 1)
    setErrors({})
  }

  const validatePassword = () => {
    const newErrors: Record<string, string> = {}
    if (!password || password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateSiteConfig = () => {
    const newErrors: Record<string, string> = {}
    if (!siteName.trim()) {
      newErrors.siteName = 'Site name is required'
    }
    if (!adminEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
      newErrors.adminEmail = 'Valid email is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleFinish = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          siteName: siteName.trim(),
          adminEmail: adminEmail.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Setup failed')
        return
      }
      toast.success('Setup completed successfully!')
      setSetupDone(true)
      // Auto-redirect to home after a brief delay
      setTimeout(() => {
        navigate('home')
      }, 1500)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (checking || setupDone) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 dark:from-gray-950 dark:via-gray-900 dark:to-emerald-950/30"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-800/20" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl dark:bg-teal-800/20" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Step {currentStep + 1} of {TOTAL_STEPS}</span>
            <span>{Math.round(((currentStep + 1) / TOTAL_STEPS) * 100)}%</span>
          </div>
          <Progress value={((currentStep + 1) / TOTAL_STEPS) * 100} className="h-1.5" />
        </div>

        <Card className="border-emerald-100/80 bg-white/80 shadow-xl shadow-emerald-100/50 backdrop-blur-sm dark:border-emerald-900/50 dark:bg-gray-900/80 dark:shadow-emerald-900/20">
          <CardContent className="p-6 sm:p-8">
            <AnimatePresence mode="wait" custom={direction}>
              {/* Step 1: Welcome */}
              {currentStep === 0 && (
                <motion.div
                  key="step-0"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                    className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30"
                  >
                    <GraduationCap className="h-10 w-10 text-white" />
                  </motion.div>

                  <h1 className="mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Welcome to Mission CS
                  </h1>
                  <p className="mb-8 max-w-sm text-sm text-muted-foreground leading-relaxed">
                    Let&apos;s get your test series platform set up in just a few steps. This will only take a minute.
                  </p>

                  <div className="mb-8 w-full space-y-3">
                    {[
                      { icon: Lock, label: 'Set your admin password' },
                      { icon: Globe, label: 'Configure your site details' },
                      { icon: Rocket, label: 'Launch your platform' },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50/50 p-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-300"
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  <Button
                    onClick={goNext}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30"
                    size="lg"
                  >
                    Let&apos;s Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Set Password */}
              {currentStep === 1 && (
                <motion.div
                  key="step-1"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-200/50 dark:shadow-emerald-900/30">
                      <Shield className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      Set Admin Password
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Choose a strong password for your admin panel
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter admin password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value)
                            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                          }}
                          className="pr-10"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          tabIndex={-1}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.password && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500"
                        >
                          {errors.password}
                        </motion.p>
                      )}
                      {password.length > 0 && password.length < 6 && (
                        <p className="text-xs text-muted-foreground">
                          Must be at least 6 characters
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="confirm-password"
                          type={showConfirm ? 'text' : 'password'}
                          placeholder="Re-enter your password"
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value)
                            if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }))
                          }}
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          tabIndex={-1}
                          aria-label={showConfirm ? 'Hide password' : 'Show password'}
                        >
                          {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500"
                        >
                          {errors.confirmPassword}
                        </motion.p>
                      )}
                      {confirmPassword.length > 0 && password === confirmPassword && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400"
                        >
                          <Check className="h-3 w-3" />
                          Passwords match
                        </motion.p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="outline"
                      onClick={goBack}
                      className="flex-1"
                      disabled={loading}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={goNext}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                      disabled={loading}
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Site Config */}
              {currentStep === 2 && (
                <motion.div
                  key="step-2"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-200/50 dark:shadow-emerald-900/30">
                      <Globe className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      Site Configuration
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Customize your platform details
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="site-name">Site Name</Label>
                      <Input
                        id="site-name"
                        type="text"
                        placeholder="Your site name"
                        value={siteName}
                        onChange={(e) => {
                          setSiteName(e.target.value)
                          if (errors.siteName) setErrors((prev) => ({ ...prev, siteName: '' }))
                        }}
                        autoFocus
                      />
                      {errors.siteName && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500"
                        >
                          {errors.siteName}
                        </motion.p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <div className="relative">
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="admin@example.com"
                          value={adminEmail}
                          onChange={(e) => {
                            setAdminEmail(e.target.value)
                            if (errors.adminEmail) setErrors((prev) => ({ ...prev, adminEmail: '' }))
                          }}
                          className="pl-10"
                        />
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                      {errors.adminEmail && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500"
                        >
                          {errors.adminEmail}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="outline"
                      onClick={goBack}
                      className="flex-1"
                      disabled={loading}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={goNext}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                      disabled={loading}
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Complete */}
              {currentStep === 3 && (
                <motion.div
                  key="step-3"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
                    className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30"
                  >
                    <Check className="h-10 w-10 text-white" strokeWidth={3} />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      All Done!
                    </h2>
                    <p className="mb-8 text-sm text-muted-foreground leading-relaxed">
                      Your platform is ready to go. You can access the admin panel anytime by navigating to <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">#admin</span>
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-6 w-full space-y-2"
                  >
                    <div className="flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50/50 p-3 text-sm dark:border-emerald-900/50 dark:bg-emerald-950/20">
                      <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">Setup completed successfully</span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="w-full"
                  >
                    <Button
                      onClick={handleFinish}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-200/50 dark:shadow-emerald-900/30"
                      size="lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="h-4 w-4 rounded-full border-2 border-white border-t-transparent"
                        />
                      ) : (
                        <>
                          Launch Dashboard
                          <Rocket className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
