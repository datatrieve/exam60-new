export interface CourseData {
  slug: string
  title: string
  subtitle: string
  description: string
  heroImage: string
  page: 'cseet' | 'cs-executive' | 'cs-professional'
  features: { icon: string; title: string; description: string }[]
  plans: PlanData[]
  faqCategory: string
}

export interface PlanData {
  name: string
  slug: string
  price: number
  originalPrice?: number
  features: string[]
  isPopular?: boolean
}

export const COURSES: CourseData[] = [
  {
    slug: 'cseet',
    title: 'CSEET Test Series',
    subtitle: 'Company Secretary Executive Entrance Test',
    description:
      'Crack the CSEET exam with comprehensive mock tests designed by All India Rankers. Get detailed evaluations, suggested answers, and personalized mentorship.',
    heroImage: '/images/cseet-course.png',
    page: 'cseet',
    features: [
      {
        icon: 'BookOpen',
        title: 'All 4 Subjects Covered',
        description:
          'Business Environment & Law, Business Management, Economics, and Legal Aptitude.',
      },
      {
        icon: 'Target',
        title: '150+ MCQs Per Test',
        description:
          'Extensive question bank covering every topic in the CSEET syllabus.',
      },
      {
        icon: 'Clock',
        title: 'Instant Score Reports',
        description: 'Get your scores immediately after submitting each test.',
      },
      {
        icon: 'BarChart3',
        title: 'Performance Analytics',
        description:
          'Track your progress with detailed analytics and performance trends.',
      },
      {
        icon: 'Users',
        title: 'FREE Mentorship Sessions',
        description:
          'Get guidance from AIR rankers and experienced CS professionals.',
      },
      {
        icon: 'FileText',
        title: 'Suggested Answers',
        description:
          'Model answers for every question to help you understand the best approach.',
      },
    ],
    plans: [
      {
        name: 'Chapterwise',
        slug: 'cseet-chapterwise',
        price: 849,
        features: [
          'All 4 subjects covered',
          '150+ MCQs per test',
          'Instant score report',
          'Performance analytics',
        ],
      },
      {
        name: 'Unitwise',
        slug: 'cseet-unitwise',
        price: 3196,
        features: [
          'Complete unit coverage',
          'Subject-wise tests',
          'Progress tracking',
          'Detailed solutions',
          'FREE Mentorship sessions',
        ],
      },
      {
        name: 'Full Syllabus',
        slug: 'cseet-full',
        price: 5999,
        originalPrice: 7999,
        isPopular: true,
        features: [
          'Entire CSEET syllabus',
          '50+ full-length tests',
          'Detailed Evaluation',
          'Suggested Answers',
          '24-48hr evaluation',
          'Priority support',
          'FREE Mentorship',
        ],
      },
    ],
    faqCategory: 'cseet',
  },
  {
    slug: 'cs-executive',
    title: 'CS Executive Test Series',
    subtitle: 'Company Secretary Executive Programme',
    description:
      'Master the CS Executive exam with module-based preparation covering all 8 modules. Practice with case studies, get detailed evaluations, and ace the exam.',
    heroImage: '/images/cs-executive.png',
    page: 'cs-executive',
    features: [
      {
        icon: 'LayoutGrid',
        title: 'Module-Based Preparation',
        description:
          'All 8 modules covered with comprehensive test series for systematic preparation.',
      },
      {
        icon: 'Briefcase',
        title: 'Case Study Practice',
        description:
          'Real-world case studies to develop practical understanding of corporate law.',
      },
      {
        icon: 'FileCheck',
        title: 'Detailed Evaluation',
        description:
          'Thorough evaluation of your answers with specific feedback and improvement tips.',
      },
      {
        icon: 'GraduationCap',
        title: 'Expert Mentorship',
        description:
          'One-on-one mentoring from qualified Company Secretaries and rankers.',
      },
      {
        icon: 'Calendar',
        title: 'Test Schedule',
        description:
          'Structured test schedule to keep your preparation on track.',
      },
      {
        icon: 'Lightbulb',
        title: 'Suggested Answers',
        description:
          'Model answers prepared by subject matter experts for every question.',
      },
    ],
    plans: [
      {
        name: 'Module-wise',
        slug: 'executive-module',
        price: 1299,
        features: [
          'All 8 modules covered',
          '100+ MCQs per test',
          'Instant score report',
          'Performance analytics',
        ],
      },
      {
        name: 'Subject-wise',
        slug: 'executive-subject',
        price: 4499,
        features: [
          'Complete subject coverage',
          'Module-wise tests',
          'Progress tracking',
          'Detailed solutions',
          'FREE Mentorship sessions',
        ],
      },
      {
        name: 'Full Syllabus',
        slug: 'executive-full',
        price: 7999,
        originalPrice: 10999,
        isPopular: true,
        features: [
          'Entire CS Executive syllabus',
          '60+ full-length tests',
          'Detailed Evaluation',
          'Suggested Answers',
          '24-48hr evaluation',
          'Priority support',
          'FREE Mentorship',
        ],
      },
    ],
    faqCategory: 'cs-executive',
  },
  {
    slug: 'cs-professional',
    title: 'CS Professional Test Series',
    subtitle: 'Company Secretary Professional Programme',
    description:
      'Excel in the CS Professional exam with advanced-level practice tests covering all elective and compulsory subjects. Designed for serious aspirants targeting top ranks.',
    heroImage: '/images/cs-professional.png',
    page: 'cs-professional',
    features: [
      {
        icon: 'Award',
        title: 'Advanced-Level Content',
        description:
          'High-quality questions matching the difficulty level of the actual exam.',
      },
      {
        icon: 'BookOpen',
        title: 'All Electives Covered',
        description:
          'Comprehensive tests for all elective and compulsory subjects.',
      },
      {
        icon: 'Scale',
        title: 'Legal Case Studies',
        description:
          'Extensive case study practice for corporate law and governance.',
      },
      {
        icon: 'FileCheck',
        title: 'Detailed Evaluation',
        description:
          'In-depth evaluation with specific feedback for improvement.',
      },
      {
        icon: 'Users',
        title: 'Expert Mentorship',
        description:
          'Guidance from practicing Company Secretaries and industry experts.',
      },
      {
        icon: 'TrendingUp',
        title: 'Performance Analytics',
        description:
          'Advanced analytics to identify strengths and weaknesses.',
      },
    ],
    plans: [
      {
        name: 'Module-wise',
        slug: 'professional-module',
        price: 1499,
        features: [
          'All modules covered',
          '100+ MCQs per test',
          'Instant score report',
          'Performance analytics',
        ],
      },
      {
        name: 'Subject-wise',
        slug: 'professional-subject',
        price: 5499,
        features: [
          'Complete subject coverage',
          'Module-wise tests',
          'Progress tracking',
          'Detailed solutions',
          'FREE Mentorship sessions',
        ],
      },
      {
        name: 'Full Syllabus',
        slug: 'professional-full',
        price: 9999,
        originalPrice: 13999,
        isPopular: true,
        features: [
          'Entire CS Professional syllabus',
          '70+ full-length tests',
          'Detailed Evaluation',
          'Suggested Answers',
          '24-48hr evaluation',
          'Priority support',
          'FREE Mentorship',
        ],
      },
    ],
    faqCategory: 'cs-professional',
  },
]

export const FEATURES = [
  {
    icon: 'BookOpen',
    title: 'Chapter-wise Tests',
    description:
      'Systematic chapter-wise tests to ensure complete coverage of the syllabus.',
  },
  {
    icon: 'FileCheck',
    title: 'Detailed Evaluation',
    description:
      'Get thorough evaluation of your answers with specific feedback and improvement suggestions.',
  },
  {
    icon: 'Zap',
    title: 'Fastest Evaluation (24-48 Hours)',
    description:
      'Industry-leading evaluation turnaround time so you can improve quickly.',
  },
  {
    icon: 'Users',
    title: 'Live Mentorship',
    description:
      'Regular live sessions with AIR rankers and experienced CS professionals.',
  },
  {
    icon: 'FileText',
    title: 'Suggested Answers',
    description:
      'Model answers for every question to help you understand the ideal approach.',
  },
  {
    icon: 'Calendar',
    title: 'Test Schedule',
    description:
      'Structured test schedule to keep your preparation organized and on track.',
  },
]

export const STATS = [
  { label: 'Students', value: 20000, suffix: '+' },
  { label: 'Mock Tests', value: 500, suffix: '+' },
  { label: 'Evaluation', value: 48, suffix: 'h' },
  { label: 'AIR Rankers', value: 8, suffix: ' & 9' },
]

export const ENROLL_URL = 'https://missioncstestseries.com/login'
export const SCHEDULE_URL =
  'https://missioncstestseries.com/cstestseriesschedule'
