'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { COURSES } from '@/lib/constants'
import {
  generateCourseSchema,
  generateOrganizationSchema,
  injectSchema,
} from '@/lib/schemas'

// Layout
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/shared/PageTransition'
import StickyCTA from '@/components/shared/StickyCTA'
import BackToTopButton from '@/components/shared/BackToTopButton'
import ScrollProgressBar from '@/components/shared/ScrollProgressBar'
import NewsletterPopup from '@/components/shared/NewsletterPopup'
import WhatsAppButton from '@/components/shared/WhatsAppButton'
import CookieConsent from '@/components/shared/CookieConsent'
import KeyboardShortcuts from '@/components/shared/KeyboardShortcuts'
import StudyStats from '@/components/shared/StudyStats'

// Shared global components
import SetupWizard from '@/components/shared/SetupWizard'
import AnnouncementBanner from '@/components/shared/AnnouncementBanner'
import SocialProofNotification from '@/components/shared/SocialProofNotification'
import ExamChecklist from '@/components/shared/ExamChecklist'
import StudyTimer from '@/components/shared/StudyTimer'
import TestimonialForm from '@/components/shared/TestimonialForm'
import DailyTip from '@/components/shared/DailyTip'
import StudyPlanner from '@/components/shared/StudyPlanner'
import PerformanceCalculator from '@/components/shared/PerformanceCalculator'
import StudyReminder from '@/components/shared/StudyReminder'
import SyllabusTracker from '@/components/shared/SyllabusTracker'
import ReferralWidget from '@/components/shared/ReferralWidget'
import ExamDayChecklist from '@/components/shared/ExamDayChecklist'
import AchievementBadges from '@/components/shared/AchievementBadges'

// Home sections
import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import HowItWorksSection from '@/components/home/HowItWorksSection'
import FeaturesGrid from '@/components/home/FeaturesGrid'
import CoursesPreview from '@/components/home/CoursesPreview'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import SuccessStoriesSection from '@/components/home/SuccessStoriesSection'
import LeaderboardSection from '@/components/home/LeaderboardSection'
import CTASection from '@/components/home/CTASection'
import ComparePlansSection from '@/components/home/ComparePlansSection'
import ContactSection from '@/components/home/ContactSection'
import GuideSection from '@/components/home/GuideSection'

// Course pages
import CoursePageTemplate from '@/components/courses/CoursePageTemplate'
import QuickQuiz from '@/components/courses/QuickQuiz'
import PricingCalculator from '@/components/courses/PricingCalculator'

// Content pages
import { ReviewsPage } from '@/components/reviews/ReviewCard'
import { FAQPage, FAQAccordion } from '@/components/faqs/FAQAccordion'
import { BlogPage } from '@/components/blog/BlogCard'
import { BlogDetail } from '@/components/blog/BlogDetail'

// Admin
import AdminDashboard from '@/components/admin/AdminDashboard'
import { AdminBlogList } from '@/components/admin/BlogManager'
import { AdminBlogCreate, AdminBlogEdit } from '@/components/admin/BlogEditor'
import { AdminFAQManager } from '@/components/admin/FAQManager'
import { AdminReviewManager } from '@/components/admin/ReviewManager'

function HomePage() {
  // Inject JSON-LD schemas
  useEffect(() => {
    const cleanups: (() => void)[] = []

    // Organization schema
    cleanups.push(injectSchema(generateOrganizationSchema()) || (() => {}))

    // Course schemas
    COURSES.forEach((course) => {
      const schema = generateCourseSchema(course.slug)
      if (schema) {
        cleanups.push(injectSchema(schema) || (() => {}))
      }
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return (
    <>
      <HeroSection />
      <StatsBar />
      <HowItWorksSection />
      <FeaturesGrid />
      <CoursesPreview />
      <TestimonialsSection />
      <SuccessStoriesSection />
      <LeaderboardSection />
      <DailyTip />
      <StudyReminder />
      <AchievementBadges />
      <ReferralWidget />
      <CTASection />
      <ContactSection />
      <ComparePlansSection />
      <GuideSection />
    </>
  )
}

function CSEETPage() {
  const course = COURSES.find((c) => c.slug === 'cseet')!
  return (
    <>
      <CoursePageTemplate course={course} />
      <QuickQuiz course={course} />
      <PricingCalculator />
      <PerformanceCalculator />
      <ExamChecklist />
      <StudyTimer />
      <StudyPlanner />
      <SyllabusTracker />
      <ExamDayChecklist />
    </>
  )
}

function CSExecutivePage() {
  const course = COURSES.find((c) => c.slug === 'cs-executive')!
  return (
    <>
      <CoursePageTemplate course={course} />
      <QuickQuiz course={course} />
      <PricingCalculator />
      <PerformanceCalculator />
      <ExamChecklist />
      <StudyTimer />
      <StudyPlanner />
      <SyllabusTracker />
      <ExamDayChecklist />
    </>
  )
}

function CSProfessionalPage() {
  const course = COURSES.find((c) => c.slug === 'cs-professional')!
  return (
    <>
      <CoursePageTemplate course={course} />
      <QuickQuiz course={course} />
      <PricingCalculator />
      <PerformanceCalculator />
      <ExamChecklist />
      <StudyTimer />
      <StudyPlanner />
      <SyllabusTracker />
      <ExamDayChecklist />
    </>
  )
}

export default function Home() {
  const { currentPage } = useAppStore()

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'cseet':
        return <CSEETPage />
      case 'cs-executive':
        return <CSExecutivePage />
      case 'cs-professional':
        return <CSProfessionalPage />
      case 'reviews':
        return <ReviewsPage />
      case 'faqs':
        return <FAQPage />
      case 'blog':
        return <BlogPage />
      case 'blog-detail':
        return <BlogDetail />
      case 'admin':
        return <AdminDashboard />
      case 'admin-blogs':
        return <AdminBlogList />
      case 'admin-blog-create':
        return <AdminBlogCreate />
      case 'admin-blog-edit':
        return <AdminBlogEdit />
      case 'admin-faqs':
        return <AdminFAQManager />
      case 'admin-reviews':
        return <AdminReviewManager />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none"
      >
        Skip to content
      </a>
      {/* SetupWizard only renders on admin pages */}
      {(currentPage as string).startsWith('admin') && <SetupWizard />}
      {/* AnnouncementBanner renders on all pages */}
      <AnnouncementBanner />
      <ScrollProgressBar />
      <Header />
      <main className="flex-1" id="main-content" tabIndex={-1}>
        <PageTransition key={currentPage}>{renderPage()}</PageTransition>
      </main>
      <Footer />
      <StickyCTA />
      <BackToTopButton />
      <KeyboardShortcuts />
      <StudyStats />
      <WhatsAppButton />
      <SocialProofNotification />
      <NewsletterPopup />
      <CookieConsent />
    </div>
  )
}
