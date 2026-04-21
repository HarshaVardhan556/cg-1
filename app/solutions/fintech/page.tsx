import SolutionPageLayout from '@/components/SolutionPageLayout'

export default function FintechPage() {
  return (
    <SolutionPageLayout
      badge="FinTech Solution"
      title="Detect hesitation"
      titleAccent="before users leave for good."
      subtitle="Financial decisions are high-stakes and hesitation-prone. Cognera surfaces friction in KYC flows, loan applications, and payment screens — without touching any financial or personal data — so your team can reduce drop-off and improve conversion with surgical precision."
      challenge="FinTech platforms lose users at critical decision points — the KYC form, the loan review screen, the payment confirmation step. Traditional analytics show you the drop-off rate. What they can't tell you is whether the user left because of frustration, distraction, or simply needing more time. Cognera knows the difference."
      outcomes={[
        { metric: '50%', label: 'Churn reduction at key drop-off points', color: '#7B6CD9' },
        { metric: '100%', label: 'DPDP & GDPR compliant. Zero PII.', color: '#10B981' },
        { metric: '+22%', label: 'Flow completion rate improvement', color: '#AAFF00' },
      ]}
      bullets={[
        'Map hesitation and pause patterns in KYC and onboarding flows',
        'Detect micro-abandonment: the moment a user stops vs. leaves',
        'Cross-app trigger shows competitor apps users check before acting',
        'Identify which users are in active evaluation vs. passive browsing',
        'Segment audiences by behavioral type: decision-ready, uncertain, high-churn-risk',
      ]}
      useCases={[
        {
          title: 'KYC & Onboarding Optimization',
          desc: 'Map exactly which fields, screens, or verification steps cause hesitation or abandonment. Prioritize UX fixes based on behavioral data, not guesswork.',
        },
        {
          title: 'Competitor Switching Detection',
          desc: 'Cross-platform intelligence reveals when users split time between your app and a competitor\'s. Understand what triggers the switch and when to intervene.',
        },
        {
          title: 'High-Intent User Identification',
          desc: 'Cognera\'s behavioral engine identifies users who are close to completing a financial action — loan application, investment, insurance purchase — so your team can reach them at the perfect moment.',
        },
        {
          title: 'Compliance-Ready Analytics',
          desc: 'Every insight is generated from anonymized behavioral signals. No financial data, no transaction records, no PII. Full DPDP, GDPR, and regulatory audit trail included.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'Privacy-safe instrumentation',
          desc: 'The Cognera SDK operates at the edge layer — stripping all financial and personal data before any signal is transmitted. Compliance is built into the architecture, not added later.',
        },
        {
          step: '02',
          title: 'Behavioral flow mapping',
          desc: 'Session flow analysis maps user journeys through your financial flows with millisecond precision. Hesitation, re-engagement, and abandonment are detected automatically.',
        },
        {
          step: '03',
          title: 'Intelligence to your stack',
          desc: 'Push behavioral segments directly to Salesforce, HubSpot, or your CRM. Trigger re-engagement campaigns within the critical decision window.',
        },
      ]}
      layoutVariant={4}
      accent="#7B6CD9"
    />
  )
}
