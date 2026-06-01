import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Cognera Data Labs | Privacy-First DeepTech from India",
  description: "Learn about Cognera Data Labs, a pioneering DeepTech startup from India building the future of privacy-first, DPDP-compliant behavioral analytics.",
  keywords: ["About Cognera Data Labs", "Privacy-first DeepTech India", "DPDP compliant startup", "behavioral analytics team India", "sovereign analytics hosting"],
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
