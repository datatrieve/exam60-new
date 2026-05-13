import { COURSES, ENROLL_URL } from './constants'

export function generateCourseSchema(courseSlug: string) {
  const course = COURSES.find((c) => c.slug === courseSlug)
  if (!course) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: 'Mission CS Test Series',
      url: 'https://missioncstestseries.com',
    },
    offers: course.plans.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: plan.price.toString(),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: ENROLL_URL,
    })),
  }
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mission CS Test Series',
    url: 'https://missioncstestseries.com',
    description:
      "India's #1 CS Test Series platform designed by All India Rankers. Trusted by 20,000+ students for CSEET, CS Executive, and CS Professional exam preparation.",
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
    },
  }
}

export function generateFAQSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function generateReviewSchema(
  reviews: {
    authorName: string
    rating: number
    reviewBody: string
    courseType: string
  }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Mission CS Test Series',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: reviews.length.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: reviews.slice(0, 10).map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.authorName,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating.toString(),
        bestRating: '5',
      },
      reviewBody: review.reviewBody,
    })),
  }
}

export function injectSchema(schema: object) {
  if (typeof document === 'undefined') return
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify(schema)
  document.head.appendChild(script)
  return () => {
    document.head.removeChild(script)
  }
}
