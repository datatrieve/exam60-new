'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X, CircleCheck, CircleX } from 'lucide-react'
import { COURSES } from '@/lib/constants'

interface ComparisonRow {
  feature: string
  cseet: string | boolean
  csExecutive: string | boolean
  csProfessional: string | boolean
}

const comparisonRows: ComparisonRow[] = [
  {
    feature: 'Price (from)',
    cseet: `₹${COURSES[0].plans[0].price}`,
    csExecutive: `₹${COURSES[1].plans[0].price}`,
    csProfessional: `₹${COURSES[2].plans[0].price}`,
  },
  {
    feature: 'Mock Tests',
    cseet: '50+',
    csExecutive: '60+',
    csProfessional: '70+',
  },
  {
    feature: 'Evaluation Time',
    cseet: '24-48 Hours',
    csExecutive: '24-48 Hours',
    csProfessional: '24-48 Hours',
  },
  {
    feature: 'Mentorship',
    cseet: true,
    csExecutive: true,
    csProfessional: true,
  },
  {
    feature: 'Suggested Answers',
    cseet: true,
    csExecutive: true,
    csProfessional: true,
  },
  {
    feature: 'Full Syllabus Tests',
    cseet: true,
    csExecutive: true,
    csProfessional: true,
  },
  {
    feature: 'Performance Dashboard',
    cseet: true,
    csExecutive: true,
    csProfessional: true,
  },
  {
    feature: 'Doubt Support',
    cseet: true,
    csExecutive: true,
    csProfessional: false,
  },
]

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
        <CircleCheck className="h-5 w-5 text-primary" />
      </div>
    ) : (
      <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-destructive/10">
        <CircleX className="h-5 w-5 text-destructive/50" />
      </div>
    )
  }
  return <span className="font-semibold">{value}</span>
}

export default function ComparePlansSection() {
  const ref = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [isHeaderSticky, setIsHeaderSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (!tableRef.current) return
      const rect = tableRef.current.getBoundingClientRect()
      setIsHeaderSticky(rect.top <= 64 && rect.bottom > 120)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="compare-plans-section" className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Compare Plans
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            Choose the right test series for your CS exam preparation
          </p>
        </motion.div>

        {/* Desktop Table */}
        <motion.div
          ref={tableRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:block"
        >
          <table className="w-full">
            <thead>
              <tr className="relative bg-gradient-to-r from-primary/8 via-primary/5 to-accent/5">
                <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">
                  Feature
                </th>
                <th className="px-6 py-4 text-center">
                  <div className="text-sm font-bold text-foreground">CSEET</div>
                  <div className="text-xs text-muted-foreground">Entrance Test</div>
                </th>
                <th className="px-6 py-4 text-center border-x border-primary/10">
                  <div className="text-sm font-bold text-foreground">CS Executive</div>
                  <div className="text-xs text-muted-foreground">Executive Programme</div>
                </th>
                <th className="px-6 py-4 text-center">
                  <div className="text-sm font-bold text-foreground">CS Professional</div>
                  <div className="text-xs text-muted-foreground">Professional Programme</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, index) => (
                <tr
                  key={row.feature}
                  className={`group transition-colors duration-200 ${
                    index % 2 === 0 ? 'bg-card' : 'bg-muted/20'
                  } hover:bg-primary/5`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {row.feature}
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-foreground/80">
                    <CellValue value={row.cseet} />
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-foreground/80 border-x border-border/50">
                    <CellValue value={row.csExecutive} />
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-foreground/80">
                    <CellValue value={row.csProfessional} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile: Stacked Cards */}
        <div className="flex flex-col gap-6 lg:hidden">
          {COURSES.map((course, index) => (
            <motion.div
              key={course.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="shine-effect rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <h3 className="mb-1 text-lg font-bold text-foreground">
                {course.title}
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                {course.subtitle}
              </p>
              <div className="space-y-3">
                {comparisonRows.map((row) => {
                    const key = index === 0 ? 'cseet' : index === 1 ? 'csExecutive' : 'csProfessional'
                    return (
                      <div
                        key={row.feature}
                        className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-sm text-muted-foreground">
                          {row.feature}
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          <CellValue
                            value={row[key]}
                          />
                        </span>
                      </div>
                    )
                  })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
