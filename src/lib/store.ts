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

interface AppState {
  currentPage: Page
  selectedBlogSlug: string | null
  navigate: (page: Page, blogSlug?: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  currentPage: 'home',
  selectedBlogSlug: null,
  navigate: (page, blogSlug) => {
    set({
      currentPage: page,
      selectedBlogSlug: blogSlug || null,
    })
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  },
}))
