import { useAppStore, type Page } from './store'

interface LinkRule {
  keyword: string
  page: Page
  className?: string
}

const rules: LinkRule[] = [
  { keyword: 'CS Executive Test Series', page: 'cs-executive' },
  { keyword: 'CS Professional Test Series', page: 'cs-professional' },
  { keyword: 'CSEET Test Series', page: 'cseet' },
  { keyword: 'Mock Tests', page: 'home' },
]

export function linkifyText(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  let remaining = text
  let key = 0

  const sortedRules = [...rules].sort(
    (a, b) => b.keyword.length - a.keyword.length
  )

  while (remaining.length > 0) {
    let earliestIndex = remaining.length
    let matchedRule: LinkRule | null = null

    for (const rule of sortedRules) {
      const idx = remaining.indexOf(rule.keyword)
      if (idx !== -1 && idx < earliestIndex) {
        earliestIndex = idx
        matchedRule = rule
      }
    }

    if (!matchedRule || earliestIndex === remaining.length) {
      parts.push(remaining)
      break
    }

    if (earliestIndex > 0) {
      parts.push(remaining.substring(0, earliestIndex))
    }

    const keyword = matchedRule.keyword
    // We return a span with an onClick handler
    parts.push(
      <span
        key={key++}
        className="text-primary font-medium cursor-pointer underline decoration-primary/40 hover:decoration-primary transition-colors"
        onClick={(e) => {
          e.preventDefault()
          useAppStore.getState().navigate(matchedRule.page)
        }}
      >
        {keyword}
      </span>
    )

    remaining = remaining.substring(earliestIndex + keyword.length)
  }

  return parts
}
