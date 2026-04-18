import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { BarChart3, Clock, Focus, Layers, ShieldCheck, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Analytics — Cognera',
  description: 'Session-level behavioral analytics with screentime intelligence, focus scoring, and engagement heatmaps.',
}

export default function AnalyticsPage() {
  return (
    <ProductPageTemplate
      badge="Product · Analytics"
      headline="Understand Every"
      headlineAccent="Behavioral Signal."
      subhead="Session-level screentime data across 15+ app categories. Know exactly when users are engaged, distracted, or on the verge of churning — before they do."
      stats={[
        { num: '500M+', label: 'Sessions Tracked' },
        { num: '99.2%', label: 'Signal Accuracy' },
        { num: '<2ms',  label: 'Collection Latency' },
        { num: '15+',   label: 'App Categories' },
      ]}
      featuresTitle="Analytics built for behavioral depth"
      features={[
        {
          icon: <Clock size={22} />,
          title: 'Screen Time Intelligence',
          desc: 'Track active vs passive engagement time across sessions. Understand how long users truly focus versus mindlessly scroll.',
        },
        {
          icon: <Focus size={22} />,
          title: 'Focus Scoring',
          desc: 'Every session gets a focus score from 0–100 based on interaction rhythm, depth, and continuity. Surface your highest-intent users instantly.',
        },
        {
          icon: <BarChart3 size={22} />,
          title: 'Engagement Heatmaps',
          desc: 'Time-of-day analysis overlaid on behavioral density charts. Know when your users are cognitively available versus task-switching.',
        },
        {
          icon: <TrendingUp size={22} />,
          title: 'Trend Visibility',
          desc: 'Week-over-week behavioral trend comparison. See how product changes shift user attention patterns at a population level.',
        },
        {
          icon: <Layers size={22} />,
          title: 'Category Classification',
          desc: 'Automated classification of sessions into 15 standardised behavioral categories. No manual tagging required.',
        },
        {
          icon: <ShieldCheck size={22} />,
          title: 'Zero PII Analytics',
          desc: 'All analysis happens on anonymised identifiers. DPDP and GDPR compliant by protocol design, not by configuration.',
        },
      ]}
      steps={[
        {
          num: '01',
          title: 'Install the Cognera SDK',
          desc: 'Drop in our lightweight native SDK (Android, React Native, Flutter). Zero main-thread impact. Three lines of initialization code.',
        },
        {
          num: '02',
          title: 'Signals are captured & classified',
          desc: 'The SDK intelligently captures behavioral signals — touch cadence, scroll velocity, dwell time — and classifies them into engagement categories in real time.',
        },
        {
          num: '03',
          title: 'View insights on your dashboard',
          desc: 'Access your full behavioral intelligence dashboard. Filter by cohort, date range, category, and focus score. Export to your data warehouse.',
        },
      ]}
      ctaTitle="Start understanding your users at behavioral depth."
      ctaDesc="14-day free trial. No credit card. Full feature access from day one."
      gradientFrom="#10B981"
      gradientTo="#AAFF00"
      accentColor="#10B981"
    />
  )
}
