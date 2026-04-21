import SolutionPageLayout from '@/components/SolutionPageLayout'

export default function EdTechPage() {
  return (
    <SolutionPageLayout
      badge="EdTech Solution"
      title="Keep learners engaged"
      titleAccent="from first lesson to last."
      subtitle="Cognera maps every learning session — where attention holds, where cognitive load spikes, and when students are truly in a deep-focus state. Build courses that adapt to real behavior, not assumed behavior."
      challenge="Traditional LMS dashboards tell you who completed a module — not whether they were actually learning. Without behavioral data, EdTech teams guess about engagement, redesign content blindly, and lose students to preventable friction points."
      outcomes={[
        { metric: '2.8x', label: 'Course completion rate improvement', color: '#55EFC4' },
        { metric: 'Early', label: 'Dropout detection before churn', color: '#A78BFA' },
        { metric: '99%', label: 'Signal capture without PII', color: '#AAFF00' },
      ]}
      bullets={[
        'See exactly which lesson sections lose attention mid-session',
        'Detect when cognitive load becomes fatigue before students quit',
        'Identify which days and times learning engagement peaks',
        'Profile each student as goal-oriented, passive, or distracted — without names or IDs',
        'Measure screen time per module and compare against completion rate',
      ]}
      useCases={[
        {
          title: 'Content Optimization',
          desc: 'Identify the exact video timestamp, article paragraph, or quiz question where attention drops. Redesign only those friction points rather than overhauling entire courses.',
        },
        {
          title: 'Drop-off Prevention',
          desc: 'Detect declining session depth before a student churns. Trigger a re-engagement notification at the right moment based on their behavioral rhythm.',
        },
        {
          title: 'Peak Learning Windows',
          desc: 'Temporal pattern analysis reveals when your audience is most receptive. Schedule live sessions, new releases, and push notifications to match peak engagement hours.',
        },
        {
          title: 'Flow State Replication',
          desc: 'Identify sessions where learners enter a deep-focus state. Understand what content, format, and pacing triggers it — then engineer more of it.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'Instrument your platform',
          desc: 'Integrate the Cognera edge-SDK in minutes. All signals are anonymized on-device before transmission. Zero PII ever leaves the learner\'s environment.',
        },
        {
          step: '02',
          title: 'Behavioral profiling begins',
          desc: 'Cognera automatically classifies session types, measures attention depth, and surfaces temporal patterns across your entire learner population.',
        },
        {
          step: '03',
          title: 'Act on the intelligence',
          desc: 'Use the Home Screen command center for daily health checks. Dive into Business Objectives reports for specific content decisions. Export cohort insights directly to your CRM.',
        },
      ]}
      layoutVariant={2}
      accent="#55EFC4"
    />
  )
}
