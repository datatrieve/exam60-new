'use client'

import { motion } from 'framer-motion'
import { Trophy, Medal, Award, Sparkles } from 'lucide-react'

interface LeaderboardStudent {
  rank: number
  name: string
  score: number
  courseType: string
  initials: string
  gradient: string
}

const students: LeaderboardStudent[] = [
  { rank: 1, name: 'Aditya Krishnan', score: 96, courseType: 'CSEET', initials: 'AK', gradient: 'medal-gold' },
  { rank: 2, name: 'Priya Sharma', score: 94, courseType: 'CS Executive', initials: 'PS', gradient: 'medal-silver' },
  { rank: 3, name: 'Rahul Verma', score: 92, courseType: 'CS Professional', initials: 'RV', gradient: 'medal-bronze' },
  { rank: 4, name: 'Ananya Reddy', score: 91, courseType: 'CSEET', initials: 'AR', gradient: 'from-emerald-500 to-emerald-700' },
  { rank: 5, name: 'Vikram Patel', score: 89, courseType: 'CS Executive', initials: 'VP', gradient: 'from-emerald-500 to-emerald-700' },
  { rank: 6, name: 'Sneha Gupta', score: 88, courseType: 'CS Professional', initials: 'SG', gradient: 'from-emerald-500 to-emerald-700' },
  { rank: 7, name: 'Karthik Iyer', score: 87, courseType: 'CS Executive', initials: 'KI', gradient: 'from-emerald-500 to-emerald-700' },
  { rank: 8, name: 'Neha Joshi', score: 85, courseType: 'CSEET', initials: 'NJ', gradient: 'from-emerald-500 to-emerald-700' },
  { rank: 9, name: 'Arjun Nair', score: 84, courseType: 'CS Professional', initials: 'AN', gradient: 'from-emerald-500 to-emerald-700' },
  { rank: 10, name: 'Divya Menon', score: 83, courseType: 'CS Executive', initials: 'DM', gradient: 'from-emerald-500 to-emerald-700' },
]

const courseBadgeColors: Record<string, string> = {
  CSEET: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  'CS Executive': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  'CS Professional': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
}

function getRankIcon(rank: number) {
  if (rank === 1) return <Trophy className="h-5 w-5 text-amber-500" />
  if (rank === 2) return <Medal className="h-5 w-5 text-slate-400" />
  if (rank === 3) return <Award className="h-5 w-5 text-orange-500" />
  return null
}

function getRankStyle(rank: number) {
  if (rank === 1) return 'border-amber-300/50 bg-amber-50/50 dark:border-amber-700/30 dark:bg-amber-950/20'
  if (rank === 2) return 'border-slate-300/50 bg-slate-50/50 dark:border-slate-700/30 dark:bg-slate-950/20'
  if (rank === 3) return 'border-orange-300/50 bg-orange-50/50 dark:border-orange-700/30 dark:bg-orange-950/20'
  return ''
}

function getMedalIcon(rank: number) {
  if (rank === 1) return <Trophy className="h-3.5 w-3.5 text-white" />
  if (rank === 2) return <Medal className="h-3.5 w-3.5 text-white" />
  if (rank === 3) return <Award className="h-3.5 w-3.5 text-white" />
  return null
}

function SparkleEffect({ delay }: { delay: number }) {
  return (
    <div className="pointer-events-none absolute -top-1 -right-1" aria-hidden="true">
      <Sparkles
        className="h-3.5 w-3.5 text-amber-400 sparkle-burst"
        style={{ animationDelay: `${delay}s` }}
      />
    </div>
  )
}

export default function LeaderboardSection() {
  const maxScore = Math.max(...students.map((s) => s.score))

  return (
    <section className="gradient-mesh section-dark-enhanced relative bg-muted/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <Trophy className="h-4 w-4" />
            Top Performers
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-shadow-primary">
            Student Leaderboard
          </h2>
          <p className="mt-3 text-muted-foreground">
            Our top-performing students across all courses. Your name could be here next!
          </p>
        </motion.div>

        {/* Desktop table */}
        <div className="mt-12 hidden md:block">
          <div className="glass-card overflow-hidden rounded-2xl border border-border">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Student</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Course</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground min-w-[200px]">Score</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, i) => (
                  <motion.tr
                    key={student.rank}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    className={`leaderboard-row-hover border-b border-border/50 ${getRankStyle(student.rank)}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {/* Animated rank badge for top 3 */}
                        {student.rank <= 3 ? (
                          <motion.div
                            className="relative flex h-9 w-9 items-center justify-center rounded-full shadow-sm"
                            initial={{ scale: 0, rotate: -180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.06 + 0.1, type: 'spring', stiffness: 200 }}
                          >
                            <div className={`flex h-9 w-9 items-center justify-center rounded-full ${student.gradient}`}>
                              {getMedalIcon(student.rank)}
                            </div>
                            <SparkleEffect delay={i * 0.3} />
                          </motion.div>
                        ) : (
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
                            {student.rank}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full shadow-sm text-xs font-bold text-white ${student.rank <= 3 ? student.gradient : `bg-gradient-to-br ${student.gradient}`}`}>
                          {student.initials}
                        </div>
                        <span className="font-semibold text-foreground">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${courseBadgeColors[student.courseType] || ''}`}>
                        {student.courseType}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <motion.div
                            className={`h-full rounded-full ${student.rank === 1 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-primary to-emerald-400'}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${(student.score / maxScore) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.06 + 0.2 }}
                          />
                        </div>
                        <span className="w-12 text-right text-sm font-bold tabular-nums text-foreground">
                          {student.score}%
                        </span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile card layout */}
        <div className="mt-8 grid gap-3 md:hidden">
          {students.map((student, i) => (
            <motion.div
              key={student.rank}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className={`relative flex items-center gap-3 rounded-xl border p-4 transition-colors ${getRankStyle(student.rank)} border-border bg-card`}
            >
              {/* Sparkle for top 3 */}
              {student.rank <= 3 && <SparkleEffect delay={i * 0.3} />}

              {/* Rank */}
              <div className="flex items-center justify-center w-8">
                {student.rank <= 3 ? (
                  <motion.div
                    className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm ${student.gradient}`}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 + 0.1, type: 'spring' }}
                  >
                    {getMedalIcon(student.rank)}
                  </motion.div>
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground">
                    {student.rank}
                  </span>
                )}
              </div>
              {/* Avatar */}
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${student.rank <= 3 ? student.gradient : `bg-gradient-to-br ${student.gradient}`}`}>
                {student.initials}
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground truncate">{student.name}</p>
                  <span className="text-sm font-bold text-primary">{student.score}%</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${courseBadgeColors[student.courseType] || ''}`}>
                    {student.courseType}
                  </span>
                  {/* Mini bar */}
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className={`h-full rounded-full ${student.rank === 1 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-primary to-emerald-400'}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(student.score / maxScore) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.06 + 0.2 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
