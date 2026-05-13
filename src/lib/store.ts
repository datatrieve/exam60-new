import { create } from 'zustand'

export type Page =
  | 'home'
  | 'cseet'
  | 'cs-executive'
  | 'cs-professional'
  | 'reviews'
  | 'faqs'
  | 'blog'
  | 'blog-detail'
  | 'admin'
  | 'admin-blogs'
  | 'admin-blog-create'
  | 'admin-blog-edit'
  | 'admin-faqs'
  | 'admin-reviews'

// Map hash paths to page identifiers
const HASH_TO_PAGE: Record<string, Page> = {
  '/': 'home',
  '/cseet-test-series': 'cseet',
  '/cs-executive-test-series': 'cs-executive',
  '/cs-professional-test-series': 'cs-professional',
  '/reviews': 'reviews',
  '/faqs': 'faqs',
  '/blog': 'blog',
  '/blog-detail': 'blog-detail',
  '/admin': 'admin',
  '/admin-blogs': 'admin-blogs',
  '/admin-blog-create': 'admin-blog-create',
  '/admin-blog-edit': 'admin-blog-edit',
  '/admin-faqs': 'admin-faqs',
  '/admin-reviews': 'admin-reviews',
}

// Map page identifiers to hash paths
const PAGE_TO_HASH: Record<Page, string> = {
  'home': '/',
  'cseet': '/cseet-test-series',
  'cs-executive': '/cs-executive-test-series',
  'cs-professional': '/cs-professional-test-series',
  'reviews': '/reviews',
  'faqs': '/faqs',
  'blog': '/blog',
  'blog-detail': '/blog-detail',
  'admin': '/admin',
  'admin-blogs': '/admin-blogs',
  'admin-blog-create': '/admin-blog-create',
  'admin-blog-edit': '/admin-blog-edit',
  'admin-faqs': '/admin-faqs',
  'admin-reviews': '/admin-reviews',
}

function parseHash(hash: string): Page {
  const path = hash.replace(/^#\/?/, '').replace(/\/$/, '')
  return HASH_TO_PAGE['/' + path] || HASH_TO_PAGE[path] || 'home'
}

interface AppState {
  currentPage: Page
  selectedBlogSlug: string | null
  navigate: (page: Page, blogSlug?: string) => void
  syncFromHash: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  currentPage: 'home',
  selectedBlogSlug: null,
  navigate: (page, blogSlug) => {
    set({
      currentPage: page,
      selectedBlogSlug: blogSlug || null,
    })
    if (typeof window !== 'undefined') {
      const hash = PAGE_TO_HASH[page] || '/'
      window.location.hash = hash
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  },
  syncFromHash: () => {
    if (typeof window === 'undefined') return
    const page = parseHash(window.location.hash)
    set({ currentPage: page })
  },
}))

// Initialize hash routing on client
if (typeof window !== 'undefined') {
  // Sync initial hash on load
  useAppStore.getState().syncFromHash()

  // Listen for hash changes
  window.addEventListener('hashchange', () => {
    useAppStore.getState().syncFromHash()
  })
}
