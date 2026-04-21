import type { Metadata } from 'next'
import ResourcePageTemplate from '@/components/ResourcePageTemplate'
import { Calendar, Video, Mic, Users, BookOpen, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Events & Webinars — Cognera',
  description: 'Live webinars, workshops, and events on behavioral analytics, privacy-first product design, and mobile intelligence.',
}

export default function EventsPage() {
  return (
    <ResourcePageTemplate
      badge="Resources · Events"
      headline="Learn Live."
      headlineAccent="Build Better."
      subhead="Monthly webinars with product leaders, technical deep dives with the Cognera engineering team, and in-person meetups across India's top tech hubs."
      layoutVariant={1}
      accentColor="#F59E0B"
      gradientFrom="#F59E0B"
      gradientTo="#EF4444"
      featuredTitle="Next Webinar: Behavioral Analytics in the DPDP Era"
      featuredDesc="Join us May 8th for a live session with our compliance engineers and product team on building analytics that survives India's new data protection regime."
      featuredCta="Register Free"
      featuredHref="#"
      cards={[
        {
          icon: <Video size={20} />,
          tag: 'Webinar · May 8',
          title: 'Behavioral Analytics in the DPDP Era',
          desc: 'Navigate India\'s Digital Personal Data Protection Act without killing your product intelligence. Live Q&A with compliance engineers.',
          href: '#',
        },
        {
          icon: <Mic size={20} />,
          tag: 'Workshop · May 22',
          title: 'SDK Integration Masterclass',
          desc: 'A 3-hour live workshop with the Cognera engineering team. Walk away with a fully integrated SDK and a working behavioral dashboard.',
          href: '#',
        },
        {
          icon: <Users size={20} />,
          tag: 'Meetup · Bangalore',
          title: 'BLR Product Analytics Meetup',
          desc: 'In-person gathering for product and data teams in Bangalore. Talks, demos, and networking at our Indiranagar office. June 5th.',
          href: '#',
        },
        {
          icon: <Calendar size={20} />,
          tag: 'Conference · July',
          title: 'Behavioral Intelligence Summit 2026',
          desc: 'Our annual conference bringing together 500+ product engineers, data scientists, and growth leaders. Speakers from top Indian and global tech companies.',
          href: '#',
        },
        {
          icon: <Globe size={20} />,
          tag: 'Webinar · June',
          title: 'Building Global Products with Local Privacy Standards',
          desc: 'How Indian product teams can simultaneously comply with DPDP, GDPR, and CCPA without fragmenting their analytics infrastructure.',
          href: '#',
        },
        {
          icon: <BookOpen size={20} />,
          tag: 'On Demand',
          title: 'Past Events Library',
          desc: 'Watch recordings of all past Cognera webinars, workshops, and conference talks. Free for all registered users.',
          href: '#',
        },
      ]}
    />
  )
}
