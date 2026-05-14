'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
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

export default function SetupWizard() {
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [setupDone, setSetupDone] = useState(false)
  const [visible, setVisible] = useState(false)
  const [stepVisible, setStepVisible] = useState(true)
  const navigate = useAppStore((s) => s.navigate)
  const containerRef = useRef<HTMLDivElement>(null)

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

  // Fade in the overlay after mount
  useEffect(() => {
    if (!checking && !setupDone) {
      requestAnimationFrame(() => setVisible(true))
    }
  }, [checking, setupDone])

  // Focus first input after step transition
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => {
      const container = containerRef.current
      if (!container) return
      const input = container.querySelector<HTMLInputElement>('input:not([type="hidden"]):not([aria-hidden])')
      if (input) input.focus()
    }, 350) // after step transition completes
    return () => clearTimeout(timer)
  }, [currentStep, visible])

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
    // Animate step out then switch
    setStepVisible(false)
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1)
      setStepVisible(true)
    }, 200)
  }

  const goBack = () => {
    setStepVisible(false)
    setTimeout(() => {
      setCurrentStep((prev) => prev - 1)
      setErrors({})
      setStepVisible(true)
    }, 200)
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
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 p-4 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gray-300/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gray-200/30 blur-3xl" />
      </div>

      <div ref={containerRef} className="relative z-10 w-full max-w-md pointer-events-auto">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Step {currentStep + 1} of {TOTAL_STEPS}</span>
            <span>{Math.round(((currentStep + 1) / TOTAL_STEPS) * 100)}%</span>
          </div>
          <Progress value={((currentStep + 1) / TOTAL_STEPS) * 100} className="h-1.5" />
        </div>

        <Card className="border-gray-100/80 bg-white shadow-xl shadow-gray-200/50">
          <CardContent className="p-6 sm:p-8">
            <div className={`transition-all duration-200 ${stepVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>

              {/* Step 1: Welcome */}
              {currentStep === 0 && (
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-gray-600 to-gray-800 shadow-lg shadow-gray-300/50">
                    <GraduationCap className="h-10 w-10 text-white" />
                  </div>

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
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/50 p-3 text-sm text-gray-700"
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={goNext}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white shadow-lg"
                    size="lg"
                  >
                    Let&apos;s Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Step 2: Set Password */}
              {currentStep === 1 && (
                <div>
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-300/50">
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
                      <Label htmlFor="setup-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="setup-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter admin password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value)
                            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                          }}
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          tabIndex={-1}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-xs text-red-500">{errors.password}</p>
                      )}
                      {password.length > 0 && password.length < 6 && (
                        <p className="text-xs text-muted-foreground">
                          Must be at least 6 characters
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="setup-confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="setup-confirm-password"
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
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                          tabIndex={-1}
                          aria-label={showConfirm ? 'Hide password' : 'Show password'}
                        >
                          {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-xs text-red-500">{errors.confirmPassword}</p>
                      )}
                      {confirmPassword.length > 0 && password === confirmPassword && (
                        <p className="flex items-center gap-1 text-xs text-gray-600">
                          <Check className="h-3 w-3" />
                          Passwords match
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="outline"
                      onClick={goBack}
                      className="flex-1 cursor-pointer"
                      disabled={loading}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={goNext}
                      className="flex-1 bg-gray-900 hover:bg-gray-800 text-white cursor-pointer"
                      disabled={loading}
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Site Config */}
              {currentStep === 2 && (
                <div>
                  <div className="mb-6 flex flex-col items-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-gray-600 to-gray-800 shadow-md shadow-gray-300/50">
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
                      <Label htmlFor="setup-site-name">Site Name</Label>
                      <Input
                        id="setup-site-name"
                        type="text"
                        placeholder="Your site name"
                        value={siteName}
                        onChange={(e) => {
                          setSiteName(e.target.value)
                          if (errors.siteName) setErrors((prev) => ({ ...prev, siteName: '' }))
                        }}
                      />
                      {errors.siteName && (
                        <p className="text-xs text-red-500">{errors.siteName}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="setup-admin-email">Admin Email</Label>
                      <div className="relative">
                        <Input
                          id="setup-admin-email"
                          type="email"
                          placeholder="admin@example.com"
                          value={adminEmail}
                          onChange={(e) => {
                            setAdminEmail(e.target.value)
                            if (errors.adminEmail) setErrors((prev) => ({ ...prev, adminEmail: '' }))
                          }}
                          className="pl-10"
                        />
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                      </div>
                      {errors.adminEmail && (
                        <p className="text-xs text-red-500">{errors.adminEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button
                      variant="outline"
                      onClick={goBack}
                      className="flex-1 cursor-pointer"
                      disabled={loading}
                    >
                      Back
                    </Button>
                    <Button
                      onClick={goNext}
                      className="flex-1 bg-gray-900 hover:bg-gray-800 text-white cursor-pointer"
                      disabled={loading}
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Complete */}
              {currentStep === 3 && (
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gray-600 to-gray-800 shadow-lg shadow-gray-300/50">
                    <Check className="h-10 w-10 text-white" strokeWidth={3} />
                  </div>

                  <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    All Done!
                  </h2>
                  <p className="mb-8 text-sm text-muted-foreground leading-relaxed">
                    Your platform is ready to go. You can access the admin panel anytime by navigating to{' '}
                    <span className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">#admin</span>
                  </p>

                  <div className="mb-6 w-full space-y-2">
                    <div className="flex items-center gap-2 rounded-lg border border-gray-100 bg-gray-50/50 p-3 text-sm">
                      <Sparkles className="h-4 w-4 text-gray-600" />
                      <span className="text-gray-700">Setup completed successfully</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleFinish}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white shadow-lg cursor-pointer"
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Saving...
                      </span>
                    ) : (
                      <>
                        Launch Dashboard
                        <Rocket className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
