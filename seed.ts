import { db } from '@/lib/db'

async function seed() {
  console.log('Seeding database...')

  // Create FAQs
  const faqs = [
    { question: 'What is included in the CSEET Test Series?', answer: 'Our CSEET Test Series includes chapter-wise tests, unit-wise tests, and full-length mock tests covering all 4 subjects - Business Environment & Law, Business Management, Economics, and Legal Aptitude.', courseType: 'cseet', order: 1 },
    { question: 'How quickly are tests evaluated?', answer: 'We provide the fastest evaluation in the industry. Most tests are evaluated within 24-48 hours of submission.', courseType: 'general', order: 1 },
    { question: 'What is the fee for CS Executive Test Series?', answer: 'We offer flexible plans starting from ₹1,299 for module-wise tests. Our most popular Full Syllabus plan is available at ₹7,999 (original price ₹10,999).', courseType: 'cs-executive', order: 1 },
    { question: 'Do you provide mentorship?', answer: 'Yes! All our Full Syllabus plans include FREE mentorship sessions with All India Rankers and experienced CS professionals.', courseType: 'general', order: 2 },
    { question: 'How do I access the tests after enrollment?', answer: 'After enrollment, you can access all tests through our online platform. Simply log in with your credentials and start taking tests immediately.', courseType: 'general', order: 3 },
    { question: 'What subjects are covered in CS Professional?', answer: 'Our CS Professional Test Series covers all elective and compulsory subjects including Governance, Risk Management, Compliance, and International Business Law.', courseType: 'cs-professional', order: 1 },
    { question: 'Can I get a refund?', answer: 'Please contact our support team for refund policies. We handle refund requests on a case-by-case basis.', courseType: 'general', order: 4 },
    { question: 'How are the test papers designed?', answer: 'All test papers are designed by All India Rankers (AIR 8 & 9) and experienced Company Secretaries to match the actual ICSI exam pattern and difficulty level.', courseType: 'general', order: 5 },
  ]

  for (const faq of faqs) {
    await db.fAQ.create({ data: faq })
  }

  // Create Reviews
  const reviews = [
    { authorName: 'Priya Sharma', reviewBody: 'Mission CS Test Series was a game-changer for my CSEET preparation. The detailed evaluation helped me identify my weak areas and the suggested answers were spot on!', rating: 5, courseType: 'cseet', isFeatured: true },
    { authorName: 'Rahul Mehta', reviewBody: 'The mock tests are very similar to the actual exam pattern. I secured AIR 45 in CS Executive thanks to the systematic test schedule and mentorship.', rating: 5, courseType: 'cs-executive', isFeatured: true },
    { authorName: 'Ananya Gupta', reviewBody: 'Best CS test series in the market! The evaluation turnaround is incredibly fast and the feedback is very detailed. Highly recommend to all CS aspirants.', rating: 5, courseType: 'cs-professional', isFeatured: true },
    { authorName: 'Vikram Patel', reviewBody: 'The chapter-wise tests helped me build a strong foundation. The mentorship sessions were incredibly valuable for clearing my doubts.', rating: 4.5, courseType: 'cseet', isFeatured: true },
    { authorName: 'Sneha Reddy', reviewBody: 'I tried multiple test series before finding Mission CS. The quality of questions and the speed of evaluation is unmatched. Worth every penny!', rating: 5, courseType: 'cs-executive', isFeatured: false },
    { authorName: 'Arjun Kumar', reviewBody: 'The suggested answers are the best part. They help you understand exactly how to write answers that score maximum marks in the actual exam.', rating: 4.5, courseType: 'cs-professional', isFeatured: false },
    { authorName: 'Kavya Nair', reviewBody: 'Very affordable pricing compared to other test series. The quality is top-notch. Cleared CSEET in first attempt!', rating: 5, courseType: 'cseet', isFeatured: false },
    { authorName: 'Deepak Singh', reviewBody: 'Great platform for CS preparation. The analytics feature helps track progress effectively. The mentorship sessions are very insightful.', rating: 4, courseType: 'cs-executive', isFeatured: false },
  ]

  for (const review of reviews) {
    await db.review.create({ data: review })
  }

  // Create a sample blog
  await db.blog.create({
    data: {
      title: 'How to Prepare for CSEET 2025: A Complete Guide',
      slug: 'how-to-prepare-for-cseet-2025',
      content: `<h2>Introduction</h2><p>The Company Secretary Executive Entrance Test (CSEET) is the first step towards becoming a Company Secretary in India. With the right strategy and preparation, you can clear this exam in your first attempt.</p><h2>Understanding the CSEET Pattern</h2><p>CSEET consists of 4 subjects: Business Environment & Law, Business Management, Economics, and Legal Aptitude. The exam is conducted online and consists of MCQs and descriptive questions.</p><h2>Preparation Strategy</h2><p>Start your preparation at least 3-4 months before the exam. Focus on understanding concepts rather than rote memorization. Regular practice with mock tests is essential for time management.</p><h2>Why Mock Tests Matter</h2><p>Mock tests help you understand the exam pattern, manage your time effectively, and identify your weak areas. Mission CS provides comprehensive test series designed by All India Rankers.</p>`,
      featured_image: null,
      meta_title: 'How to Prepare for CSEET 2025 - Complete Guide',
      meta_description: 'Complete guide to prepare for CSEET 2025 exam. Tips, strategies, and study plan for Company Secretary Executive Entrance Test.',
      status: 'published',
    },
  })

  await db.blog.create({
    data: {
      title: 'Top 10 Tips for CS Executive Exam Preparation',
      slug: 'top-10-tips-cs-executive-preparation',
      content: `<h2>Tip 1: Create a Study Schedule</h2><p>A well-structured study schedule is the foundation of effective preparation. Allocate dedicated time slots for each module and subject.</p><h2>Tip 2: Practice with Mock Tests</h2><p>Regular mock test practice helps you understand the exam pattern and improves your time management skills.</p><h2>Tip 3: Focus on Conceptual Understanding</h2><p>Rather than memorizing, focus on understanding the underlying concepts. This will help you tackle any type of question in the exam.</p>`,
      featured_image: null,
      meta_title: 'Top 10 Tips for CS Executive Exam',
      meta_description: 'Discover the top 10 tips for CS Executive exam preparation by experts and rankers.',
      status: 'published',
    },
  })

  console.log('Database seeded successfully!')
}

seed()
  .catch(console.error)
  .finally(() => process.exit(0))
