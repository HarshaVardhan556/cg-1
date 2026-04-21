import type { Metadata } from 'next'
import ResourcePageTemplate from '@/components/ResourcePageTemplate'
import { Users, MessageSquare, Trophy, BookOpen, Mic, GitBranch } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Community — Cognera',
  description: 'Join the Cognera community. Connect with product engineers, data scientists, and growth teams using behavioral intelligence to build better products.',
}

export default function CommunityPage() {
  return (
    <ResourcePageTemplate
      badge="Resources · Community"
      headline="Build Together."
      headlineAccent="Grow Together."
      subhead="A community of product engineers, behavioral researchers, and growth professionals building the future of privacy-first intelligence. Join 8,000+ members."
      layoutVariant={3}
      accentColor="#A78BFA"
      gradientFrom="#A78BFA"
      gradientTo="#7C3AED"
      featuredTitle="Join the Cognera Slack Community"
      featuredDesc="8,000+ product engineers and behavioral researchers. Get your SDK questions answered in minutes. Share what you're building. Learn from the best."
      featuredCta="Join on Slack"
      featuredHref="#"
      cards={[
        {
          icon: <MessageSquare size={20} />,
          tag: 'Discussion',
          title: 'Community Forum',
          desc: 'Ask questions, share insights, and get peer reviews on your behavioral analytics implementation. Cognera engineers are active participants.',
          href: '#',
        },
        {
          icon: <GitBranch size={20} />,
          tag: 'Open Source',
          title: 'Cognera on GitHub',
          desc: 'SDK source code, example apps, community integrations, and open-source behavioral analysis tooling. Contribute, fork, and build on top.',
          href: '#',
        },
        {
          icon: <Trophy size={20} />,
          tag: 'Program',
          title: 'Signal Ambassador Program',
          desc: 'Become a Cognera Signal Ambassador. Get early access to new products, exclusive merch, and a direct line to the product team.',
          href: '#',
        },
        {
          icon: <BookOpen size={20} />,
          tag: 'Showcase',
          title: 'Community Showcase',
          desc: 'See how other teams are using Cognera behavioral data to reduce churn, improve onboarding, and build better features. Submit your own story.',
          href: '#',
        },
        {
          icon: <Mic size={20} />,
          tag: 'Media',
          title: 'The Behavioral Signal Podcast',
          desc: 'Weekly conversations with product leaders, data scientists, and behavioral researchers on what attention, focus, and intent really mean for modern products.',
          href: '#',
        },
        {
          icon: <Users size={20} />,
          tag: 'Meetups',
          title: 'Local Chapters',
          desc: 'Cognera community chapters in Bangalore, Mumbai, Delhi, Hyderabad, and Chennai. In-person meetups, workshops, and hackathons quarterly.',
          href: '#',
        },
      ]}
    />
  )
}
