import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Zero-PII Security Architecture | SOC 2 Type II | Cognera",
  description: "Explore Cognera's Zero-PII security architecture. Built with SOC 2 Type II compliance and DPDP 2023 compliance by design, ensuring complete client-side privacy.",
  keywords: ["Zero-PII security architecture", "SOC 2 Type II compliant analytics", "DPDP 2023 compliant data", "privacy-first tech stack", "enterprise user analytics security"],
}

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
