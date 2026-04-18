import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { Flag, Percent, Users, Zap, BarChart2, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Feature Flags — Cognera',
  description: 'Behavior-aware feature rollouts. Launch to the right users at the right time based on engagement signals.',
}

export default function FeatureFlagsPage() {
  return (
    <ProductPageTemplate
      badge="Product · Feature Flags"
      headline="Ship Features to the"
      headlineAccent="Right Brains."
      subhead="Feature flags powered by behavioral cohorts. Roll out to hyper-engaged users first. Gate by focus score, session depth, or behavioral segment — not just device attributes."
      stats={[
        { num: '∞',     label: 'Flags Supported' },
        { num: '<50ms', label: 'Flag Evaluation' },
        { num: '99.9%', label: 'Uptime SLA' },
        { num: '0',     label: 'SDK Weight Added' },
      ]}
      featuresTitle="Feature control powered by behavioral intelligence"
      features={[
        {
          icon: <Flag size={22} />,
          title: 'Behavioral Targeting',
          desc: 'Target feature rollouts using behavioral cohorts — not just device type. Show features to users with high focus scores and retention signals first.',
        },
        {
          icon: <Percent size={22} />,
          title: 'Gradual Rollouts',
          desc: 'Roll out to 1%, 10%, 50%, 100% of a segment with a single slider. Auto-pause if error rates or negative behavioral signals spike.',
        },
        {
          icon: <Users size={22} />,
          title: 'Cohort-Based Gating',
          desc: 'Gate features based on Cognera behavioral cohorts: Hyper-Engaged, Transitioning, At-Risk. Let behavior define who sees what.',
        },
        {
          icon: <Zap size={22} />,
          title: 'Instant Kill Switch',
          desc: 'Kill any feature in under 200ms across your entire user base. No deployment required. Critical for production incidents.',
        },
        {
          icon: <BarChart2 size={22} />,
          title: 'A/B Testing Built-In',
          desc: 'Every flag is also an experiment. Compare behavioral outcomes between variant groups. Get statistical significance reports automatically.',
        },
        {
          icon: <ShieldCheck size={22} />,
          title: 'Audit Logs',
          desc: 'Every flag change is logged with who made it, when, and what the behavioral impact was. Built for compliance-conscious engineering teams.',
        },
      ]}
      steps={[
        {
          num: '01',
          title: 'Define a flag and targeting rules',
          desc: 'Create a flag in the Cognera dashboard. Define your targeting rules using behavioral cohorts, or simple user attributes. It takes 2 minutes.',
        },
        {
          num: '02',
          title: 'SDK evaluates flags client-side',
          desc: "Flags are evaluated in-process on the device using a cached rule set. No network roundtrip required. Evaluation latency is under 50ms always.",
        },
        {
          num: '03',
          title: 'Monitor behavioral impact in real time',
          desc: 'Every flag rollout is automatically tracked against behavioral metrics. See focus score, session depth, and retention changes in real time.',
        },
      ]}
      ctaTitle="Stop shipping features to everyone equally."
      ctaDesc="Use behavioral intelligence to decide who gets your next feature first."
      gradientFrom="#F59E0B"
      gradientTo="#EF4444"
      accentColor="#F59E0B"
    />
  )
}
