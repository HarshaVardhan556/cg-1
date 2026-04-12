import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionEdtechPage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="EdTech"
      titleGradient="Keep learners engaged"
      subtitle="Identify where learners disengage and optimize study journeys with session-level insights."
      featureTitle="Key outcomes"
      features={[
        'Track lesson and module completion behavior',
        'Identify content drop-off points by session',
        'Compare engagement across category patterns',
      ]}
      stepsTitle="How it works"
      steps={[
        'Instrument your app with Cognera SDK',
        'Measure category engagement during learning flows',
        'Iterate content strategy based on retention patterns',
      ]}
    />
  )
}
