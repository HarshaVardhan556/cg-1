import type { Metadata } from 'next'
import ResourcePageTemplate from '@/components/ResourcePageTemplate'
import { BookOpen, Code2, Video, FileText, Zap, GitMerge } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog — Cognera',
  description: 'Insights on behavioral analytics, privacy-first product intelligence, and the future of engagement measurement.',
}

export default function BlogPage() {
  return (
    <ResourcePageTemplate
      badge="Resources · Blog"
      headline="Intelligence"
      headlineAccent="in Writing."
      subhead="Deep dives on behavioral analytics, privacy-first product design, and what real engagement data reveals about how modern users think."
      layoutVariant={2}
      accentColor="#10B981"
      gradientFrom="#10B981"
      gradientTo="#AAFF00"
      featuredTitle="Subscribe to Behavioral Intelligence Weekly"
      featuredDesc="One email a week. The most important stories in privacy-first analytics, behavioral design, and product intelligence. No fluff."
      featuredCta="Subscribe Free"
      featuredHref="/get-started"
      cards={[
        {
          icon: <BookOpen size={20} />,
          tag: 'Deep Dive',
          title: 'Why Click-Through Rates Are Lying to You',
          desc: "CTR is a measure of how many people clicked — not how many people cared. Here's what behavioral signals reveal about attention that clicks never will.",
          href: '#',
        },
        {
          icon: <Code2 size={20} />,
          tag: 'Technical',
          title: 'How Cognera Achieves Zero-PII Signal Capture',
          desc: 'A deep technical walkthrough of our edge-layer identity stripping protocol and the cryptographic techniques that make k-anonymity practical at scale.',
          href: '#',
        },
        {
          icon: <Zap size={20} />,
          tag: 'Product',
          title: 'Introducing Focus Score: The New KPI for Engagement',
          desc: 'We built Focus Score because every existing engagement metric was telling half-truths. Here is how it works and why it predicts retention better than DAU.',
          href: '#',
        },
        {
          icon: <FileText size={20} />,
          tag: 'Compliance',
          title: "What India's DPDP Act Means for Your Analytics Stack",
          desc: "India's Digital Personal Data Protection Act changes what you can collect and how. We break down the implications and what a compliant stack looks like.",
          href: '#',
        },
        {
          icon: <Video size={20} />,
          tag: 'Case Study',
          title: 'How an EdTech Platform Reduced 40% Churn with Behavioral Cohorts',
          desc: 'A leading Indian EdTech shifted from "who left" to "why they left" using Cognera behavioral cohorts. Their journey from vanity metrics to behavioral truth.',
          href: '#',
        },
        {
          icon: <GitMerge size={20} />,
          tag: 'Architecture',
          title: 'Session Stitching Without Cookies: The Technical Architecture',
          desc: 'Linking behavioral sessions across time without device IDs, cookies, or fingerprinting. Our approach to cross-session identity resolution in a privacy-first world.',
          href: '#',
        },
      ]}
    />
  )
}
