import SolutionPageLayout from '@/components/SolutionPageLayout'

export default function EcommercePage() {
  return (
    <SolutionPageLayout
      badge="E-Commerce Solution"
      title="Understand every step"
      titleAccent="of the buyer journey."
      subtitle="Cognera automatically classifies sessions into browsing, consideration, and high-intent purchasing modes. See when shoppers are ready to buy, when they're distracted, and what triggers them to convert — or abandon."
      challenge="Cart abandonment analysis tells you the WHERE, not the WHY. Without behavioral intelligence, teams can't distinguish between a casual browser and a high-intent buyer, miss the micro-moment when purchase intent peaks, and waste budget on users who were never close to converting."
      outcomes={[
        { metric: '40%', label: 'Cart abandonment reduction', color: '#FFEAA7' },
        { metric: 'Auto', label: 'Buyer intent classification', color: '#10B981' },
        { metric: 'Real-time', label: 'Purchase trigger identification', color: '#AAFF00' },
      ]}
      bullets={[
        'Classify sessions as browsing, consideration, or ready-to-buy automatically',
        'Daily heatmaps reveal peak commercial hours: morning, afternoon, evening',
        'Micro-abandonment detection flags the exact moment a user pauses or exits',
        'Cross-app trigger analysis shows what users do right before purchasing',
        'Compare shopper behavior vs. site structure to find conversion friction',
      ]}
      useCases={[
        {
          title: 'Purchase Intent Scoring',
          desc: 'Every session is scored in real time. Sales and marketing teams see which users are in high-intent mode right now — without any personal data — and can trigger the right nudge at the right moment.',
        },
        {
          title: 'Abandonment Root Cause',
          desc: 'Was it price, distraction, or confusion? Behavioral patterns during checkout reveal whether users left because of a UX issue or simply weren\'t ready. Fix the right problem.',
        },
        {
          title: 'Peak Hours Campaign Timing',
          desc: 'Temporal pattern analysis identifies exactly when your shoppers are most active. Schedule flash sales, push notifications, and email campaigns to hit during peak attention windows.',
        },
        {
          title: 'Cross-Platform Triggers',
          desc: 'Understand what apps or activities precede a purchase session. Map the digital context that leads users to your platform so you can optimize acquisition channels accordingly.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'Integrate the SDK',
          desc: 'Lightweight edge-SDK installs in under 30 minutes on web or mobile. Signals are stripped of PII on-device. Your shoppers\' identities are completely protected.',
        },
        {
          step: '02',
          title: 'Session classification runs',
          desc: 'Cognera\'s behavioral engine classifies every session automatically — browsing, evaluating, or ready-to-buy. E-Commerce Intelligence reports surface within hours of going live.',
        },
        {
          step: '03',
          title: 'Drive revenue decisions',
          desc: 'Use the E-Commerce Intelligence section to benchmark conversion behavior, spot mid-funnel friction, and align campaign timing with peak buyer activity.',
        },
      ]}
      layoutVariant={1}
      accent="#FFEAA7"
    />
  )
}
