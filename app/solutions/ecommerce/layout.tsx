import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "E-Commerce Behavioral Intelligence | Buyer Journey Analytics | Cognera",
  description: "Optimize your e-commerce buyer journey and reduce cart abandonment with Cognera's privacy-first behavioral intelligence and conversion funnel optimization.",
  keywords: ["e-commerce buyer journey analytics", "ecommerce user behavior tracking", "reduce cart abandonment", "privacy-first e-commerce intelligence", "buyer journey optimization"],
}

export default function EcommerceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
