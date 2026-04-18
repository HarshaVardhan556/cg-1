import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { Database, RefreshCw, Layers, Lock, Cpu, Activity } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Customer Data Platform — Cognera',
  description: 'Unify behavioral and product data into a single privacy-first customer view. Anonymous by design, powerful by architecture.',
}

export default function CustomerDataPlatformPage() {
  return (
    <ProductPageTemplate
      badge="Product · Customer Data Platform"
      headline="One View of Every"
      headlineAccent="User's Intent."
      subhead="A behavioral-first CDP that stitches anonymous session signals into coherent user journeys — no PII, no third-party cookies required. Pure behavioral fidelity."
      stats={[
        { num: '1B+',  label: 'Events Processed Daily' },
        { num: '0',    label: 'PII Collected' },
        { num: '10ms', label: 'Profile Lookup' },
        { num: '100%', label: 'Identity Isolation' },
      ]}
      featuresTitle="A CDP that respects identity while revealing behavior"
      features={[
        {
          icon: <Database size={22} />,
          title: 'Behavioral Unified Profiles',
          desc: 'Each user is represented as an anonymous behavioral profile — not a name or email. Rich with session history, cohort membership, and intent signals.',
        },
        {
          icon: <RefreshCw size={22} />,
          title: 'Cross-Session Stitching',
          desc: 'Cognera links sessions across devices and time using behavioral fingerprinting. No cookies. No device IDs. Just consistent intent mapping.',
        },
        {
          icon: <Layers size={22} />,
          title: 'Behavioral Cohort Sync',
          desc: 'Push behavioral cohort membership to your CRM, ad platform, or marketing automation tool. Activate behavioral segments without exposing identity.',
        },
        {
          icon: <Lock size={22} />,
          title: 'Edge Privacy Layer',
          desc: 'PII is stripped at the device edge before any data leaves. Our ingestion layer receives only anonymised behavioral events. Validated by DPDP auditors.',
        },
        {
          icon: <Cpu size={22} />,
          title: 'Real-Time Enrichment',
          desc: 'Behavioral profiles are enriched in under 10ms. Every event enriches the profile instantly — no batch processing delays for critical path decisions.',
        },
        {
          icon: <Activity size={22} />,
          title: 'Event Schema Builder',
          desc: 'Define custom behavioral events with a schema builder. Add structured metadata to any user action for richer downstream analysis.',
        },
      ]}
      steps={[
        {
          num: '01',
          title: 'Define your behavioral event taxonomy',
          desc: 'Use our schema builder to define what behavioral events matter to your product. Map them to Cognera standard signals or define custom schemas.',
        },
        {
          num: '02',
          title: 'Events flow into behavioral profiles',
          desc: 'As users interact with your app, events flow into their behavioral profile. Cross-session stitching links them seamlessly across time and devices.',
        },
        {
          num: '03',
          title: 'Activate cohorts across your stack',
          desc: 'Push behavioral cohorts to your CRM, ad networks, or communication tools via native integrations. Real people without real data exposure.',
        },
      ]}
      ctaTitle="Build a user model that respects privacy by design."
      ctaDesc="Cognera CDP is built for the post-cookie era. Start understanding users without compromising them."
      gradientFrom="#06B6D4"
      gradientTo="#3B82F6"
      accentColor="#06B6D4"
    />
  )
}
