import type { Metadata } from 'next'
import ResourcePageTemplate from '@/components/ResourcePageTemplate'
import { Headphones, MessageCircle, BookOpen, Zap, Clock, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Support — Cognera',
  description: 'Get help from the Cognera team. Documentation, live chat, email support, and dedicated enterprise onboarding.',
}

export default function SupportPage() {
  return (
    <ResourcePageTemplate
      badge="Resources · Support"
      headline="We're With You"
      headlineAccent="Every Step."
      subhead="From SDK integration to enterprise onboarding and compliance reviews — the Cognera support team responds within hours, not days."
      accentColor="#06B6D4"
      gradientFrom="#06B6D4"
      gradientTo="#3B82F6"
      featuredTitle="Need enterprise-grade support?"
      featuredDesc="Dedicated Slack channel, response SLA under 2 hours, and a named technical account manager for implementation and compliance questions."
      featuredCta="Talk to Sales"
      featuredHref="/contact-sales"
      cards={[
        {
          icon: <MessageCircle size={20} />,
          tag: '< 4 hr Response',
          title: 'Live Chat Support',
          desc: 'Real humans. Real answers. Our support engineers are online 9am–9pm IST on weekdays. Enterprise plans include 24/7 coverage.',
          href: '#',
        },
        {
          icon: <BookOpen size={20} />,
          tag: 'Self-Service',
          title: 'Documentation Hub',
          desc: 'Comprehensive SDK guides, API references, architectural docs, and compliance walkthroughs. Searchable and always up to date.',
          href: '/resources/docs',
        },
        {
          icon: <Zap size={20} />,
          tag: 'Quick Start',
          title: 'Integration Guides',
          desc: 'Step-by-step guides for Android, React Native, Flutter, and Unity. Most teams are sending behavioral signals within 30 minutes.',
          href: '/resources/docs',
        },
        {
          icon: <Headphones size={20} />,
          tag: 'Enterprise',
          title: 'Dedicated Onboarding',
          desc: 'Enterprise customers get a named implementation engineer for the first 30 days. We stay involved until your dashboard is live and your team is confident.',
          href: '/contact-sales',
        },
        {
          icon: <Clock size={20} />,
          tag: 'SLA',
          title: 'System Status',
          desc: 'Real-time status page for all Cognera services. Historical uptime data, incident reports, and maintenance windows. Always transparent.',
          href: '#',
        },
        {
          icon: <ShieldCheck size={20} />,
          tag: 'Compliance',
          title: 'DPO & Compliance Reviews',
          desc: 'Need to pass a DPDP or GDPR audit? Our compliance team can join your review call, provide architecture diagrams, and sign BAAs for enterprise customers.',
          href: '/contact-sales',
        },
      ]}
    />
  )
}
