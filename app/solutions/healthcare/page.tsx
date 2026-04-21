import SolutionPageLayout from '@/components/SolutionPageLayout'

export default function HealthcarePage() {
  return (
    <SolutionPageLayout
      badge="Healthcare Solution"
      title="Improve patient engagement"
      titleAccent="without touching personal data."
      subtitle="Understand how patients interact with health apps — adherence patterns, content drop-offs, care journey friction — all from anonymized behavioral signals. Zero PHI. Zero PII. Complete behavioral clarity."
      challenge="Healthcare apps struggle to understand why patients disengage. Did they stop using the app because they recovered, got confused, or simply forgot? Without behavioral resolution, product teams guess about adherence, compliance teams can't audit engagement quality, and patients fall through the gaps in digital care journeys."
      outcomes={[
        { metric: '60%', label: 'Improvement in app adherence rates', color: '#96CEB4' },
        { metric: 'Zero', label: 'PHI or PII ever collected or stored', color: '#10B981' },
        { metric: 'HIPAA', label: 'Aligned, DPDP validated, GDPR ready', color: '#AAFF00' },
      ]}
      bullets={[
        'Track care journey adherence without any personal health information',
        'Identify exactly where patients drop off in onboarding, medication reminders, and care plans',
        'Measure cognitive load during complex health flows — forms, results pages, instructions',
        'Detect behavioral patterns that correlate with disengagement before it becomes abandonment',
        'Temporal pattern analysis for the best times to send health reminders',
      ]}
      useCases={[
        {
          title: 'Care Journey Friction Mapping',
          desc: 'Map the exact points in your care journey — onboarding, symptom tracking, medication flows — where patients hesitate, pause, or abandon. Redesign with precision.',
        },
        {
          title: 'Adherence Pattern Monitoring',
          desc: 'Track session frequency and depth over time for patient cohorts. Identify declining engagement patterns before non-adherence becomes a clinical concern.',
        },
        {
          title: 'Cognitive Load in Health Flows',
          desc: 'Health apps routinely overwhelm users with complex information. The Attention & Cognitive Load section shows where mental fatigue peaks, so you can redesign for clarity.',
        },
        {
          title: 'Regulatory-Grade Privacy',
          desc: 'Cognera\'s HIPAA-aligned, DPDP-validated, GDPR-ready architecture means your compliance team can audit every behavioral insight with confidence that no PHI was ever involved.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'Privacy-first instrumentation',
          desc: 'Cognera\'s edge-SDK strips all health-related data at the point of capture. Only anonymized behavioral signals — timing, depth, flow patterns — are transmitted.',
        },
        {
          step: '02',
          title: 'Care journey mapping',
          desc: 'The behavioral engine builds a complete map of patient interactions across every screen, flow, and feature in your health app — profiling session depth, attention, and fatigue.',
        },
        {
          step: '03',
          title: 'Improve outcomes with intelligence',
          desc: 'Use Temporal Patterns to optimize reminder timing. Use Per-User Intelligence to identify at-risk patients. Export behavioral risk cohorts to your patient engagement platform.',
        },
      ]}
      layoutVariant={6}
      accent="#96CEB4"
    />
  )
}
