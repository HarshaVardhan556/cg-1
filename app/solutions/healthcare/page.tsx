import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionHealthcarePage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="Healthcare"
      titleGradient="Improve patient engagement"
      subtitle="Track adherence journeys and uncover dropout moments in digital care experiences."
      featureTitle="Key outcomes"
      features={[
        'Measure adherence-related session engagement',
        'Understand care journey dropout patterns',
        'Improve app-driven health outcomes over time',
      ]}
      stepsTitle="How it works"
      steps={[
        'Capture patient app session and category context',
        'Identify low-adherence segments from behavior markers',
        'Refine reminders and journey design from insights',
      ]}
    />
  )
}
