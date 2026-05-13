import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...\n");

  // Clean existing data
  console.log("Cleaning existing data...");
  await prisma.coursePlan.deleteMany();
  await prisma.course.deleteMany();
  await prisma.review.deleteMany();
  await prisma.fAQ.deleteMany();
  await prisma.blog.deleteMany();

  // ==================== COURSES ====================
  console.log("Seeding courses...");

  const courses = await Promise.all([
    prisma.course.create({
      data: {
        slug: "cseet-test-series",
        title: "CSEET Test Series",
        subtitle: "Crack CS Executive Entrance Test with Confidence",
        description:
          "Comprehensive test series designed specifically for CSEET aspirants. Practice with 50+ mock tests covering all four subjects - Business Environment and Law, Business Management, Ethics and Communication, and Economics. Get expert evaluation, detailed suggested answers, and performance analytics to track your progress.",
        heroImage: "/images/cseet-course.png",
        banner: "/images/cseet-course.png",
        metaTitle: "CSEET Test Series 2025 - 50+ Mock Tests | Mission CS",
        metaDescription:
          "Prepare for CSEET with India's most comprehensive test series. 50+ mock tests with expert evaluation, detailed answers, and performance analytics.",
        features: JSON.stringify([
          "50+ Chapterwise Mock Tests",
          "20+ Unitwise Mock Tests",
          "10 Full Syllabus Mock Tests",
          "Expert Evaluation within 48 hours",
          "Detailed Suggested Answers",
          "Performance Analytics Dashboard",
          "Mobile-Friendly Platform",
          "Previous Year Question Papers",
        ]),
        plans: {
          create: [
            {
              name: "Chapterwise Plan",
              slug: "cseet-chapterwise",
              price: 849,
              originalPrice: null,
              isPopular: false,
              sortOrder: 0,
              features: JSON.stringify([
                "50+ Chapterwise Tests",
                "All 4 Subjects Covered",
                "Expert Evaluation",
                "Suggested Answers",
              ]),
            },
            {
              name: "Unitwise Plan",
              slug: "cseet-unitwise",
              price: 3196,
              originalPrice: null,
              isPopular: false,
              sortOrder: 1,
              features: JSON.stringify([
                "20+ Unitwise Tests",
                "All 4 Subjects Covered",
                "Expert Evaluation",
                "Suggested Answers",
                "Performance Analytics",
              ]),
            },
            {
              name: "Full Syllabus Plan",
              slug: "cseet-full-syllabus",
              price: 5999,
              originalPrice: 7999,
              isPopular: true,
              sortOrder: 2,
              features: JSON.stringify([
                "Everything in Chapterwise + Unitwise",
                "10 Full Syllabus Mock Tests",
                "Previous Year Papers",
                "Priority Evaluation",
                "Doubt Support",
                "Performance Analytics",
                "Access till Next Exam",
              ]),
            },
          ],
        },
      },
    }),

    prisma.course.create({
      data: {
        slug: "cs-executive-test-series",
        title: "CS Executive Test Series",
        subtitle: "Your Path to Clearing CS Executive in First Attempt",
        description:
          "The most trusted test series for CS Executive students. Covering all 8 modules across both modules (Jurisprudence, Interpretation and General Laws, Company Law, Setting up of Business Entities, Corporate Accounting, Cost & Management Accounting, Tax Laws, General & Commercial Laws). Features expert evaluation with detailed feedback and suggested answers.",
        heroImage: "/images/cs-executive.png",
        banner: "/images/cs-executive.png",
        metaTitle: "CS Executive Test Series 2025 - Expert Evaluated Mock Tests | Mission CS",
        metaDescription:
          "Prepare for CS Executive with expert-evaluated mock tests. All 8 modules covered with detailed suggested answers and performance tracking.",
        features: JSON.stringify([
          "80+ Chapterwise Mock Tests",
          "30+ Unitwise Mock Tests",
          "15 Full Syllabus Mock Tests",
          "Expert Evaluation within 48 hours",
          "Detailed Suggested Answers",
          "Performance Analytics Dashboard",
          "Previous Year Question Papers",
          "Doubt Support",
        ]),
        plans: {
          create: [
            {
              name: "Chapterwise Plan",
              slug: "cs-executive-chapterwise",
              price: 999,
              originalPrice: null,
              isPopular: false,
              sortOrder: 0,
              features: JSON.stringify([
                "80+ Chapterwise Tests",
                "All 8 Modules Covered",
                "Expert Evaluation",
                "Suggested Answers",
              ]),
            },
            {
              name: "Unitwise Plan",
              slug: "cs-executive-unitwise",
              price: 3696,
              originalPrice: null,
              isPopular: false,
              sortOrder: 1,
              features: JSON.stringify([
                "30+ Unitwise Tests",
                "All 8 Modules Covered",
                "Expert Evaluation",
                "Suggested Answers",
                "Performance Analytics",
              ]),
            },
            {
              name: "Full Syllabus Plan",
              slug: "cs-executive-full-syllabus",
              price: 6999,
              originalPrice: 8999,
              isPopular: true,
              sortOrder: 2,
              features: JSON.stringify([
                "Everything in Chapterwise + Unitwise",
                "15 Full Syllabus Mock Tests",
                "Previous Year Papers",
                "Priority Evaluation",
                "Doubt Support",
                "Performance Analytics",
                "Access till Next Exam",
              ]),
            },
          ],
        },
      },
    }),

    prisma.course.create({
      data: {
        slug: "cs-professional-test-series",
        title: "CS Professional Test Series",
        subtitle: "Master CS Professional with India's Best Test Series",
        description:
          "Advanced test series for CS Professional students covering all elective and mandatory modules. Designed by qualified Company Secretaries with extensive practice material. Includes case studies, scenario-based questions, and previous year paper patterns to ensure thorough preparation.",
        heroImage: "/images/cs-professional.png",
        banner: "/images/cs-professional.png",
        metaTitle: "CS Professional Test Series 2025 - Expert Mock Tests | Mission CS",
        metaDescription:
          "Comprehensive CS Professional test series with expert evaluation. All modules covered with detailed suggested answers and case study practice.",
        features: JSON.stringify([
          "100+ Chapterwise Mock Tests",
          "40+ Unitwise Mock Tests",
          "20 Full Syllabus Mock Tests",
          "Expert Evaluation within 48 hours",
          "Detailed Suggested Answers",
          "Case Study Practice",
          "Performance Analytics Dashboard",
          "Priority Doubt Support",
        ]),
        plans: {
          create: [
            {
              name: "Chapterwise Plan",
              slug: "cs-professional-chapterwise",
              price: 1199,
              originalPrice: null,
              isPopular: false,
              sortOrder: 0,
              features: JSON.stringify([
                "100+ Chapterwise Tests",
                "All Modules Covered",
                "Expert Evaluation",
                "Suggested Answers",
              ]),
            },
            {
              name: "Unitwise Plan",
              slug: "cs-professional-unitwise",
              price: 4196,
              originalPrice: null,
              isPopular: false,
              sortOrder: 1,
              features: JSON.stringify([
                "40+ Unitwise Tests",
                "All Modules Covered",
                "Expert Evaluation",
                "Suggested Answers",
                "Performance Analytics",
              ]),
            },
            {
              name: "Full Syllabus Plan",
              slug: "cs-professional-full-syllabus",
              price: 7999,
              originalPrice: 9999,
              isPopular: true,
              sortOrder: 2,
              features: JSON.stringify([
                "Everything in Chapterwise + Unitwise",
                "20 Full Syllabus Mock Tests",
                "Previous Year Papers",
                "Priority Evaluation",
                "Doubt Support",
                "Performance Analytics",
                "Access till Next Exam",
              ]),
            },
          ],
        },
      },
    }),
  ]);

  console.log(`✅ Created ${courses.length} courses with plans\n`);

  // ==================== FAQs ====================
  console.log("Seeding FAQs...");

  const faqs = await prisma.fAQ.createMany({
    data: [
      // General FAQs
      {
        question: "What is Mission CS Test Series?",
        answer:
          "Mission CS Test Series is India's leading online test series platform for Company Secretary (CS) students. We provide comprehensive mock tests for CSEET, CS Executive, and CS Professional exams with expert evaluation, detailed suggested answers, and performance analytics to help you ace your exams.",
        courseType: "general",
        order: 1,
      },
      {
        question: "How does the evaluation process work?",
        answer:
          "Our expert evaluators, who are qualified Company Secretaries, review your answers within 24-48 hours of submission. Each answer is evaluated on parameters like conceptual clarity, legal provisions cited, structure, and presentation. You receive detailed feedback along with model suggested answers to help you improve.",
        courseType: "general",
        order: 2,
      },
      {
        question: "Can I access tests on mobile?",
        answer:
          "Yes, our platform is fully mobile-responsive and works seamlessly on smartphones, tablets, and desktops. You can attempt tests on any device with an internet connection. We also have a PWA (Progressive Web App) that provides an app-like experience on mobile devices.",
        courseType: "general",
        order: 3,
      },
      {
        question: "How long is the test series access valid?",
        answer:
          "The access validity depends on the plan you choose. Chapterwise and Unitwise plans are valid for 6 months from the date of purchase. Full Syllabus plans are valid till the next exam session. You can extend your access at a nominal fee if needed.",
        courseType: "general",
        order: 4,
      },
      {
        question: "Do you offer refunds?",
        answer:
          "We offer a 7-day refund policy if you're not satisfied with the quality of our test series. However, if you have attempted more than 3 tests, the refund request will not be processed. To request a refund, please contact our support team at support@missioncs.com.",
        courseType: "general",
        order: 5,
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major payment methods including UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and popular wallets. You can also pay via bank transfer. For EMI options, credit card EMI is available on orders above ₹3000.",
        courseType: "general",
        order: 6,
      },
      // CSEET FAQs
      {
        question: "What is CSEET?",
        answer:
          "CSEET (CS Executive Entrance Test) is the entrance exam conducted by ICSI (Institute of Company Secretaries of India) for admission to the CS Executive programme. It is a computer-based test consisting of 4 papers: Business Environment and Law, Business Management, Ethics and Communication, and Economics. The exam is conducted every 2 months.",
        courseType: "cseet",
        order: 1,
      },
      {
        question: "How many mock tests are available for CSEET?",
        answer:
          "We offer 50+ mock tests covering all subjects in our Chapterwise plan, 20+ unitwise tests, and 10 full syllabus mock tests. Each test is designed to simulate the actual CSEET exam pattern with 35-40 MCQs and 100 marks total. New tests are added before every exam session.",
        courseType: "cseet",
        order: 2,
      },
      {
        question: "What subjects are covered in CSEET test series?",
        answer:
          "Our CSEET test series covers all four subjects: (1) Business Environment and Law - covering business laws, commercial laws, and the Companies Act, (2) Business Management - covering management concepts, functions, and practices, (3) Ethics and Communication - covering business ethics and communication skills, (4) Economics - covering micro and macro economics.",
        courseType: "cseet",
        order: 3,
      },
      {
        question: "Is the CSEET test series updated for the latest syllabus?",
        answer:
          "Yes, our test series is regularly updated to align with the latest ICSI syllabus and exam pattern. We update our question bank after every exam session based on new ICSI notifications, amendments, and the latest trends observed in actual examinations.",
        courseType: "cseet",
        order: 4,
      },
      {
        question: "Can I attempt CSEET tests in Hindi?",
        answer:
          "Currently, our CSEET test series is available only in English as per the ICSI exam pattern. However, we provide simplified explanations and summaries in our suggested answers that make legal concepts easier to understand for Hindi-medium students.",
        courseType: "cseet",
        order: 5,
      },
      // CS Executive FAQs
      {
        question: "What is covered in CS Executive Test Series?",
        answer:
          "Our CS Executive test series covers all 8 modules across both modules of the CS Executive programme. Module 1 includes Jurisprudence, Interpretation and General Laws (Paper 1), Company Law (Paper 2), Setting up of Business Entities (Paper 3), and Corporate Accounting (Paper 4). Module 2 includes Cost & Management Accounting (Paper 5), Tax Laws (Paper 6), General & Commercial Laws (Paper 7), and Economics (Paper 8).",
        courseType: "cs-executive",
        order: 1,
      },
      {
        question: "How often are new tests added for CS Executive?",
        answer:
          "New tests are added before every exam session (June and December). We add approximately 10-15 new tests each session, including tests based on recent amendments, case studies, and questions inspired by the latest ICSI study material. We also add special tests on newly notified rules and regulations.",
        courseType: "cs-executive",
        order: 2,
      },
      {
        question: "Does the CS Executive test series include case studies?",
        answer:
          "Absolutely! Case studies form an integral part of our CS Executive test series, especially for subjects like Company Law, Corporate Accounting, and Tax Laws. Each case study is designed to test your analytical abilities and practical application of legal provisions, similar to what you'll encounter in the actual exam.",
        courseType: "cs-executive",
        order: 3,
      },
      {
        question: "How is the CS Executive test series different from free mock tests available online?",
        answer:
          "Our test series stands apart in several ways: (1) Every answer is evaluated by qualified Company Secretaries, not just auto-graded MCQs, (2) You get detailed suggested answers with section references, (3) Performance analytics track your improvement over time, (4) Questions are curated based on latest exam trends and ICSI study material, (5) You get dedicated doubt support for clarifications.",
        courseType: "cs-executive",
        order: 4,
      },
      {
        question: "Can I get my specific doubts resolved?",
        answer:
          "Yes, Full Syllabus plan subscribers get access to our doubt support feature. You can post your doubts related to any test question or CS Executive topic, and our team of qualified Company Secretaries will respond within 24 hours. Chapterwise and Unitwise plan users can upgrade to get this feature.",
        courseType: "cs-executive",
        order: 5,
      },
      // CS Professional FAQs
      {
        question: "What modules are covered in CS Professional test series?",
        answer:
          "Our CS Professional test series covers all elective and mandatory modules. This includes Governance, Risk Management, Compliance and Ethics, Advanced Tax Laws, Drafting, Pleading and Conveyancing, Secretarial Audit, Compliance Management and Due Diligence, Corporate Restructuring, Insolvency Law and Practice, Resolution of Corporate Disputes, and various elective subjects.",
        courseType: "cs-professional",
        order: 1,
      },
      {
        question: "Do you provide suggested answers for CS Professional tests?",
        answer:
          "Yes, detailed suggested answers are provided for every CS Professional test. These answers include relevant section references, case law citations, and practical formatting examples (especially for drafting and pleading subjects). The suggested answers serve as excellent reference material for your final exam preparation.",
        courseType: "cs-professional",
        order: 2,
      },
      {
        question: "How frequently is the CS Professional test series updated?",
        answer:
          "We update our CS Professional test series before every exam session with new questions based on recent amendments, notifications, and case laws. Given the dynamic nature of CS Professional subjects, especially Tax Laws and Corporate Law, we ensure our question bank reflects the latest legal provisions and exam trends.",
        courseType: "cs-professional",
        order: 3,
      },
      {
        question: "Are there separate tests for elective subjects in CS Professional?",
        answer:
          "Yes, we offer dedicated test series for all popular elective subjects including Insolvency Law, Corporate Restructuring, Intellectual Property Rights, Forensic Audit, International Taxation, and Banking Law. Each elective has chapterwise tests and a comprehensive mock test designed around the elective syllabus.",
        courseType: "cs-professional",
        order: 4,
      },
      {
        question: "Can working professionals benefit from the CS Professional test series?",
        answer:
          "Absolutely! Our platform is designed keeping working professionals in mind. Tests can be attempted at any time, and you get flexibility in scheduling. The Full Syllabus plan offers access until the next exam, giving you ample time to prepare alongside your job. Our performance analytics help you identify weak areas so you can focus your limited study time effectively.",
        courseType: "cs-professional",
        order: 5,
      },
    ],
  });

  console.log(`✅ Created ${faqs.count} FAQs\n`);

  // ==================== REVIEWS ====================
  console.log("Seeding reviews...");

  const reviews = await prisma.review.createMany({
    data: [
      // CSEET Reviews
      {
        authorName: "Priya Sharma",
        reviewBody:
          "The test series was incredibly helpful for my CSEET preparation. The mock tests were very similar to the actual exam pattern, and the expert evaluation helped me identify my weak areas. I scored 142 marks out of 200 in my first attempt, all thanks to Mission CS!",
        rating: 5.0,
        courseType: "cseet",
        isFeatured: true,
        datePublished: new Date("2025-01-15"),
      },
      {
        authorName: "Vikram Singh",
        reviewBody:
          "I secured AIR 8 in CSEET thanks to Mission CS Test Series! The chapterwise tests ensured I was thorough with every topic. The suggested answers were exceptional - they helped me understand how to structure my answers properly.",
        rating: 5.0,
        courseType: "cseet",
        isFeatured: true,
        datePublished: new Date("2025-02-20"),
      },
      {
        authorName: "Ananya Reddy",
        reviewBody:
          "As a working professional, I had limited time for CSEET prep. Mission CS helped me practice efficiently with their unitwise tests. The mobile-friendly platform was a big plus - I could practice during my commute!",
        rating: 4.5,
        courseType: "cseet",
        isFeatured: false,
        datePublished: new Date("2025-01-28"),
      },
      {
        authorName: "Rohit Mehta",
        reviewBody:
          "Good quality questions and very prompt evaluation. I received my evaluated answers within 24 hours every time. The only suggestion would be to add more descriptive question practice. Overall, very satisfied with the Full Syllabus plan.",
        rating: 4.5,
        courseType: "cseet",
        isFeatured: false,
        datePublished: new Date("2025-03-05"),
      },
      {
        authorName: "Sneha Patel",
        reviewBody:
          "Mission CS Test Series is the best investment I made for my CSEET preparation. The performance analytics feature helped me track my progress and focus on weaker subjects. Cleared CSEET with distinction!",
        rating: 5.0,
        courseType: "cseet",
        isFeatured: false,
        datePublished: new Date("2025-02-10"),
      },
      // CS Executive Reviews
      {
        authorName: "Rahul Gupta",
        reviewBody:
          "Detailed evaluation helped me understand where I was going wrong in Company Law answers. The evaluators provide section references in their feedback which is extremely useful. Passed both modules in my first attempt with good marks!",
        rating: 4.5,
        courseType: "cs-executive",
        isFeatured: true,
        datePublished: new Date("2025-01-22"),
      },
      {
        authorName: "Deepika Nair",
        reviewBody:
          "The CS Executive test series is comprehensive and well-structured. The case studies in Company Law tests are particularly good - they really test your understanding of legal provisions. Highly recommended for all CS Executive students.",
        rating: 5.0,
        courseType: "cs-executive",
        isFeatured: false,
        datePublished: new Date("2025-02-15"),
      },
      {
        authorName: "Arjun Kapoor",
        reviewBody:
          "I was struggling with Tax Laws until I subscribed to Mission CS. The chapterwise tests for each section of the Income Tax Act were a game-changer. The suggested answers with case law references made revision so much easier.",
        rating: 4.5,
        courseType: "cs-executive",
        isFeatured: false,
        datePublished: new Date("2025-03-01"),
      },
      {
        authorName: "Kavitha Subramaniam",
        reviewBody:
          "Best test series for CS Executive! The questions are very close to what actually comes in the exam. I practiced with the Full Syllabus plan for 3 months and cleared both modules with exemption in 3 subjects. Thank you Mission CS!",
        rating: 5.0,
        courseType: "cs-executive",
        isFeatured: true,
        datePublished: new Date("2025-01-30"),
      },
      {
        authorName: "Manish Verma",
        reviewBody:
          "The Corporate Accounting tests are excellent. They cover all types of problems - company final accounts, amalgamation, liquidation, etc. The step-by-step suggested answers helped me understand the correct approach to each problem.",
        rating: 4.5,
        courseType: "cs-executive",
        isFeatured: false,
        datePublished: new Date("2025-02-25"),
      },
      {
        authorName: "Pooja Deshmukh",
        reviewBody:
          "I gave my CS Executive exams after a 2-year gap, and Mission CS helped me get back on track. The chapterwise tests were perfect for revision. The evaluation feedback was constructive and helped me improve significantly. Cleared both modules!",
        rating: 5.0,
        courseType: "cs-executive",
        isFeatured: false,
        datePublished: new Date("2025-03-10"),
      },
      // CS Professional Reviews
      {
        authorName: "Ananya Patel",
        reviewBody:
          "Best test series for CS Professional! The Governance, Risk Management, and Compliance tests are very well designed. The case studies are practical and reflect real-world scenarios. This was crucial for my preparation.",
        rating: 5.0,
        courseType: "cs-professional",
        isFeatured: true,
        datePublished: new Date("2025-01-18"),
      },
      {
        authorName: "Sanjay Krishnan",
        reviewBody:
          "As a working CS professional pursuing CS Professional, time management was my biggest challenge. Mission CS allowed me to practice at my own pace. The Insolvency Law and Corporate Restructuring tests are top-notch.",
        rating: 4.5,
        courseType: "cs-professional",
        isFeatured: false,
        datePublished: new Date("2025-02-12"),
      },
      {
        authorName: "Meera Joshi",
        reviewBody:
          "The drafting tests in Mission CS are exceptional. They cover all types of notices, resolutions, agreements, and petitions. The suggested answers include proper formatting and legal language, which is exactly what examiners look for.",
        rating: 5.0,
        courseType: "cs-professional",
        isFeatured: false,
        datePublished: new Date("2025-02-28"),
      },
      {
        authorName: "Aditya Rajput",
        reviewBody:
          "I used Mission CS for my CS Professional December attempt and cleared all subjects. The Advanced Tax Law tests with latest amendments were extremely useful. The evaluation team is very thorough - they point out even minor mistakes.",
        rating: 5.0,
        courseType: "cs-professional",
        isFeatured: true,
        datePublished: new Date("2025-01-25"),
      },
      {
        authorName: "Shruti Mishra",
        reviewBody:
          "The Forensic Audit elective tests were detailed and covered practical aspects of forensic auditing. The case studies were industry-relevant. This test series is worth every penny for CS Professional students.",
        rating: 4.5,
        courseType: "cs-professional",
        isFeatured: false,
        datePublished: new Date("2025-03-08"),
      },
    ],
  });

  console.log(`✅ Created ${reviews.count} reviews\n`);

  // ==================== BLOGS ====================
  console.log("Seeding blogs...");

  const blogs = await Promise.all([
    prisma.blog.create({
      data: {
        title: "How to Clear CS Executive Exam in First Attempt",
        slug: "how-to-clear-cs-executive-exam",
        content: `
<h2>Introduction</h2>
<p>Clearing the CS Executive exam in your first attempt is a goal that many aspiring Company Secretaries share. With the right strategy, dedication, and resources, it's absolutely achievable. In this comprehensive guide, we'll walk you through proven strategies that have helped thousands of students clear both modules of the CS Executive exam on their first try.</p>

<h2>Understanding the Exam Pattern</h2>
<p>The CS Executive exam consists of <strong>two modules</strong>, each containing four papers. Module 1 includes Jurisprudence, Interpretation and General Laws, Company Law, Setting up of Business Entities, and Corporate Accounting. Module 2 covers Cost & Management Accounting, Tax Laws, General & Commercial Laws, and Economics. Each paper carries 100 marks, and you need a minimum of 40% in each paper and 50% aggregate to pass.</p>

<h3>Key Facts About the Exam</h3>
<p>The exam is conducted twice a year — in <strong>June and December</strong>. Each paper is of 3 hours duration. The question paper typically includes a mix of descriptive questions, case studies, and practical problems. Understanding the weightage of each topic helps you prioritize your preparation effectively.</p>

<h2>Creating a Study Plan</h2>
<p>A well-structured study plan is the foundation of your preparation. Start by analyzing the syllabus and allocating time based on the weightage and difficulty of each subject. <strong>Consistency is key</strong> — study for at least 4-5 hours daily, and increase this to 8-10 hours during the last 2 months before the exam.</p>

<p>Here's a recommended breakdown:</p>
<p><strong>Months 1-4:</strong> Complete the ICSI study material for all subjects. Make comprehensive notes for each chapter. Focus on understanding concepts rather than rote learning.</p>
<p><strong>Months 5-6:</strong> Start practicing with mock tests and previous year question papers. Identify your weak areas and revise them thoroughly. Focus on answer writing practice, especially for Company Law and Tax Laws.</p>

<h2>The Role of Test Series in Preparation</h2>
<p>A good test series like <strong>Mission CS Test Series</strong> can be a game-changer for your preparation. Here's why:</p>
<p><strong>Exam-like Practice:</strong> Mock tests simulate the actual exam environment, helping you manage time and reduce exam anxiety. When you've practiced 50+ tests before the actual exam, you feel much more confident walking into the examination hall.</p>
<p><strong>Expert Evaluation:</strong> Professional evaluation by qualified Company Secretaries helps you understand where you're going wrong. The detailed feedback, including section references and suggested improvements, is invaluable for improving your answer quality.</p>

<h2>Tips for Answer Writing</h2>
<p>Good answer writing is a skill that comes with practice. Always start with an introduction, cover the legal provisions and case laws, and conclude with a summary. Use headings and subheadings to organize your answers. <strong>Quote relevant section numbers</strong> and landmark case judgments to score maximum marks.</p>

<h2>Conclusion</h2>
<p>Clearing CS Executive in the first attempt requires a combination of thorough preparation, consistent practice, and smart strategy. Start early, practice regularly with a quality test series, and stay focused on your goal. Remember, every successful Company Secretary once stood where you are today. With dedication and the right approach, you can definitely achieve your goal!</p>
        `,
        meta_title:
          "How to Clear CS Executive Exam in First Attempt - Complete Guide 2025",
        meta_description:
          "Learn proven strategies to clear CS Executive exam in first attempt. Comprehensive guide covering study plans, test series benefits, and answer writing tips.",
        status: "published",
      },
    }),

    prisma.blog.create({
      data: {
        title: "Complete Guide to CSEET 2025",
        slug: "complete-guide-to-cseet-2025",
        content: `
<h2>What is CSEET?</h2>
<p><strong>CSEET (CS Executive Entrance Test)</strong> is the mandatory entrance examination conducted by the Institute of Company Secretaries of India (ICSI) for students seeking admission to the CS Executive programme. Introduced in 2020, CSEET replaced the earlier Foundation Programme and has become the gateway to one of the most prestigious professional courses in India.</p>

<h2>CSEET 2025 Exam Pattern</h2>
<p>CSEET is a computer-based test (CBT) conducted <strong>four times a year</strong> — in January, May, July, and November. The exam consists of <strong>four papers</strong> conducted in a single session of 120 minutes (2 hours):</p>
<p><strong>Paper 1: Business Environment and Law</strong> (35 questions, 50 marks) — Covers the Companies Act, contract law, business environment concepts, and fundamental rights.</p>
<p><strong>Paper 2: Business Management</strong> (35 questions, 50 marks) — Covers management principles, functions, planning, organizing, directing, and controlling.</p>
<p><strong>Paper 3: Economics</strong> (35 questions, 50 marks) — Covers micro and macro economics, Indian economy, banking, and financial institutions.</p>
<p><strong>Paper 4: Ethics and Communication</strong> (35 questions, 50 marks) — Covers business ethics, communication skills, and English grammar.</p>

<h3>Important Details</h3>
<p>Each paper contains 35 multiple-choice questions (MCQs) plus a <strong>viva voce</strong> component for 15 marks. There is <strong>no negative marking</strong> for wrong answers. The qualifying marks are 40% in each paper and 50% aggregate.</p>

<h2>How to Prepare for CSEET 2025</h2>
<p>Preparation for CSEET requires a focused and strategic approach. Since the exam is MCQ-based, your preparation should emphasize <strong>conceptual clarity</strong> and <strong>quick recall</strong>. Here's a month-wise strategy:</p>

<p><strong>Weeks 1-2:</strong> Familiarize yourself with the complete syllabus. Read the ICSI provided study material thoroughly. Make short notes for quick revision.</p>
<p><strong>Weeks 3-6:</strong> Take chapterwise mock tests to assess your understanding. Focus on weaker areas. Practice with previous year questions to understand the exam pattern.</p>
<p><strong>Weeks 7-8:</strong> Take full-length mock tests under timed conditions. Revise all notes. Focus on the viva voce preparation — practice speaking on current business and legal topics.</p>

<h2>Why Practice with Mission CS Test Series?</h2>
<p>Mission CS offers the most comprehensive CSEET test series with <strong>50+ chapterwise tests, 20+ unitwise tests, and 10 full syllabus mock tests</strong>. Our questions are designed by qualified Company Secretaries who understand the exam pattern inside out. With detailed performance analytics and expert evaluation, you'll know exactly where you stand before the actual exam.</p>

<h2>CSEET Registration and Important Dates 2025</h2>
<p>Registration for CSEET can be done online through the ICSI website. The registration fee is ₹1500. Students who have passed the Senior Secondary (10+2) examination are eligible to register. Keep checking the ICSI website for the latest notification regarding exam dates and registration deadlines.</p>

<h2>Conclusion</h2>
<p>CSEET 2025 is your first step towards becoming a Company Secretary. With systematic preparation and regular practice using quality mock tests, clearing CSEET becomes much easier. Start early, stay consistent, and remember — <strong>practice makes perfect!</strong></p>
        `,
        meta_title:
          "Complete Guide to CSEET 2025 - Exam Pattern, Syllabus & Preparation Tips",
        meta_description:
          "Everything you need to know about CSEET 2025. Detailed guide covering exam pattern, syllabus, preparation strategy, registration process, and study tips.",
        status: "published",
      },
    }),

    prisma.blog.create({
      data: {
        title: "CS Professional Exam Preparation Tips",
        slug: "cs-professional-exam-preparation-tips",
        content: `
<h2>The Challenge of CS Professional</h2>
<p>The <strong>CS Professional programme</strong> is the final stage of the Company Secretary course and arguably the most challenging. It tests not only your knowledge of corporate laws and practices but also your ability to apply them in practical scenarios. The exam requires a deep understanding of complex legal provisions, case laws, and their practical implications in corporate governance.</p>

<h2>Understanding the CS Professional Structure</h2>
<p>The CS Professional programme consists of <strong>8 papers</strong> divided into two modules. Module 3 includes Governance, Risk Management, Compliance and Ethics (Paper 1), Advanced Tax Laws (Paper 2), and Drafting, Pleading and Conveyancing (Paper 3). Module 4 includes Secretarial Audit, Compliance Management and Due Diligence (Paper 4), Corporate Restructuring (Paper 5), Insolvency Law and Practice (Paper 6), and Resolution of Corporate Disputes (Paper 7). Students also choose one elective subject from various options.</p>

<h3>Elective Options</h3>
<p>Popular elective subjects include <strong>Intellectual Property Rights and Law, International Taxation, Banking Law and Practice, Forensic Audit, and Information Systems Audit</strong>. Choose your elective based on your career goals and interest areas, as this can significantly impact your future professional opportunities.</p>

<h2>Top 10 Preparation Tips</h2>
<p><strong>1. Start with ICSI Study Material:</strong> The ICSI study material is comprehensive and covers the entire syllabus. Read it at least twice before moving to reference books or supplementary materials.</p>
<p><strong>2. Create a Revision Schedule:</strong> Unlike CS Executive, CS Professional requires multiple rounds of revision. Plan for at least 3-4 complete revisions before the exam.</p>
<p><strong>3. Practice Case Studies:</strong> Most CS Professional papers are case study-heavy. Practice as many case studies as possible to develop your analytical and application skills.</p>
<p><strong>4. Stay Updated on Amendments:</strong> Corporate laws are frequently amended. Subscribe to legal updates and make notes of recent amendments, notifications, and circulars.</p>
<p><strong>5. Use a Quality Test Series:</strong> Mission CS offers <strong>100+ chapterwise tests</strong> and <strong>20 full syllabus mock tests</strong> for CS Professional. Regular practice with expert evaluation ensures you're exam-ready.</p>

<h2>The Importance of Answer Writing Practice</h2>
<p>CS Professional papers are predominantly descriptive. Your ability to write <strong>clear, structured, and legally sound answers</strong> determines your score. Practice writing answers within time constraints. Use headings, subheadings, and bullet points to organize your answers. Always quote relevant <strong>section numbers, rules, and landmark case judgments</strong> to demonstrate your knowledge depth.</p>

<h2>Balancing Work and Preparation</h2>
<p>Many CS Professional students are working professionals. If you're in this category, <strong>time management becomes crucial</strong>. Utilize weekends for intensive study sessions, and dedicate at least 2-3 hours on weekdays. Make use of commute time for revision using mobile-friendly platforms. The flexibility of online test series like Mission CS allows you to practice whenever and wherever you want.</p>

<h2>Conclusion</h2>
<p>CS Professional is the final hurdle in your journey to becoming a qualified Company Secretary. While it's challenging, a structured preparation strategy combined with consistent practice can help you clear it successfully. Invest in a good test series, practice regularly, and believe in your preparation. Your CS designation is waiting for you!</p>
        `,
        meta_title:
          "CS Professional Exam Preparation Tips - Strategy Guide 2025",
        meta_description:
          "Expert tips for CS Professional exam preparation. Learn study strategies, time management, answer writing techniques, and how to use test series effectively.",
        status: "published",
      },
    }),
  ]);

  console.log(`✅ Created ${blogs.length} blog posts\n`);

  console.log("🎉 Seeding completed successfully!");
  console.log("────────────────────────────────");
  console.log(`Courses: ${courses.length}`);
  console.log(`FAQs: ${faqs.count}`);
  console.log(`Reviews: ${reviews.count}`);
  console.log(`Blogs: ${blogs.length}`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
