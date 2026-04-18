import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Industry Solutions — Cognera',
  description: 'Tailored behavioral intelligence for E-commerce, EdTech, FinTech, Gaming, and Healthcare. See how Cognera solves industry-specific engagement challenges.',
  keywords: ['industry behavioral analytics', 'ecommerce analytics India', 'fintech user behavior', 'edtech engagement metrics'],
}

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
