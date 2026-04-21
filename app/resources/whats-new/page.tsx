import type { Metadata } from 'next'
import ResourcePageTemplate from '@/components/ResourcePageTemplate'
import { Sparkles, Zap, Shield, BarChart3, Flag, Database } from 'lucide-react'

export const metadata: Metadata = {
  title: "What's New — Cognera",
  description: "The latest product updates, feature releases, and improvements from the Cognera engineering team.",
}

export default function WhatsNewPage() {
  return (
    <ResourcePageTemplate
      badge="Resources · What's New"
      headline="Constantly Getting"
      headlineAccent="Sharper."
      subhead="The Cognera product team ships every two weeks. Every release makes behavioral intelligence more precise, more performant, and more privacy-safe."
      layoutVariant={4}
      accentColor="#AAFF00"
      gradientFrom="#10B981"
      gradientTo="#AAFF00"
      featuredTitle="SDK v2.4.0 is now available"
      featuredDesc="Our biggest SDK update in 2026. 40% smaller binary, React Native support, and a new Focus Score API. Update today."
      featuredCta="See Release Notes"
      featuredHref="/resources/docs"
      cards={[
        {
          icon: <Sparkles size={20} />,
          tag: 'April 2026 · Major',
          title: 'SDK v2.4.0 — React Native & 40% Size Reduction',
          desc: 'Native React Native bridge, Flutter SDK improvements, and a 40% reduction in SDK binary weight. The lightest version of Cognera ever shipped.',
          href: '#',
        },
        {
          icon: <BarChart3 size={20} />,
          tag: 'March 2026 · Feature',
          title: 'Focus Score API — Now Generally Available',
          desc: 'Access per-session Focus Scores via REST API and webhook. Trigger personalized in-app moments based on real-time user focus state.',
          href: '#',
        },
        {
          icon: <Flag size={20} />,
          tag: 'March 2026 · Feature',
          title: 'Behavioral Feature Flags — Cohort Targeting V2',
          desc: 'Target feature flags using Cognera behavioral cohorts with sub-50ms evaluation latency. Now supports nested cohort logic and time-based rollouts.',
          href: '#',
        },
        {
          icon: <Shield size={20} />,
          tag: 'February 2026 · Compliance',
          title: 'DPDP v3 Compliance Certification',
          desc: 'Cognera is now certified under India\'s DPDP Act v3 requirements. Our data architecture has been independently audited and validated.',
          href: '#',
        },
        {
          icon: <Database size={20} />,
          tag: 'February 2026 · Integration',
          title: 'Databricks & Redshift Warehouse Native Export',
          desc: 'Two new warehouse destinations added to our pipeline. Behavioral event streams now flow directly into Databricks Unity Catalog and Amazon Redshift.',
          href: '#',
        },
        {
          icon: <Zap size={20} />,
          tag: 'January 2026 · Performance',
          title: 'Signal Collection Latency Reduced to Sub-2ms',
          desc: 'Backend infrastructure overhaul brings average signal collection latency from 4.2ms to 1.8ms. No SDK changes required — all server-side.',
          href: '#',
        },
      ]}
    />
  )
}
