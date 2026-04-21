import SolutionPageLayout from '@/components/SolutionPageLayout'

export default function EnterprisePage() {
  return (
    <SolutionPageLayout
      badge="Enterprise Solution"
      title="Behavioral governance"
      titleAccent="at organizational scale."
      subtitle="Give leadership a live view of how digital tools are adopted, how engaged employees or customers really are, and which platforms are sticky enough to justify continued investment. All in real time. All privacy-safe."
      challenge="Enterprise analytics tools generate dashboards full of activity data — logins, sessions, click streams. But leadership needs to know which tools are actually moving the needle: Is engagement growing or declining? Are power users concentrating in one team? Are platforms at churn risk? Standard tools can't answer these questions without invasive tracking."
      outcomes={[
        { metric: '4x', label: 'Clarity on platform adoption across teams', color: '#74B9FF' },
        { metric: '100%', label: 'PII isolation. ISO 27001 + SOC2 Type II.', color: '#10B981' },
        { metric: '10x', label: 'Faster compliance audit generation', color: '#AAFF00' },
      ]}
      bullets={[
        'Engagement scorecards with pass/fail vs. KPI targets for any product',
        'Daily Active vs. Weekly vs. Monthly stickiness ratio tracking',
        'Per-user behavioral profiling: power users, passive browsers, churn risks',
        'Temporal patterns reveal when tool adoption peaks across the organization',
        'Push behavioral cohorts to your data warehouse, CRM, or CDP',
      ]}
      useCases={[
        {
          title: 'Executive Dashboard Health Checks',
          desc: 'The Cognera Home Screen gives leadership a one-click view of platform health across Growth, Engagement, Behaviour, and Cognitive Load dimensions — with focus alerts surfacing what needs immediate attention.',
        },
        {
          title: 'KPI Benchmarking',
          desc: 'Set organizational engagement targets and track performance against them automatically. The Engagement Scorecard flags platforms below target before they become adoption problems.',
        },
        {
          title: 'Power User & Churn Risk Identification',
          desc: 'Cognera automatically profiles users as goal-oriented, passive browsers, distracted users, or power users — surfacing surging accounts ready to expand and declining accounts at risk of churn.',
        },
        {
          title: 'Compliance & Audit Ready',
          desc: 'Every behavioral insight is generated from zero-PII data. Your Cognera Library contains pre-built compliance reports and audit trail documentation for regulatory requirements.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'Deploy across your stack',
          desc: 'Single SDK deployment covers web and mobile. For large organizations, we provide managed onboarding with a dedicated implementation engineer.',
        },
        {
          step: '02',
          title: 'Platform intelligence activates',
          desc: 'Behavioral signals flow into Cognera\'s 6-section intelligence platform: Home Screen, Business Objectives, E-Commerce Intel, User Intelligence, Temporal Patterns, and Library.',
        },
        {
          step: '03',
          title: 'Leadership gets clarity',
          desc: 'Share dashboard views, export behavioral cohorts to your data warehouse, and push segments to your CRM. All within your existing compliance and security framework.',
        },
      ]}
      layoutVariant={3}
      accent="#74B9FF"
    />
  )
}
