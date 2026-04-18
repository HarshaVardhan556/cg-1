import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Platform Products — Cognera',
  description: 'Explore the Cognera behavioral intelligence suite: Analytics, Session Intelligence, Category Insights, and Cohort Segmentation. Built for privacy-first growth.',
  keywords: ['Cognera products', 'behavioral analytics platform', 'privacy analytics tools', 'session intelligence'],
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
