import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionGamingPage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="Gaming"
      titleGradient="Retain players longer"
      subtitle="Pinpoint friction in level progression and optimize retention-driving gameplay loops."
      featureTitle="Key outcomes"
      features={[
        'Observe level-level session drop-off behavior',
        'Track category switching during gameplay cycles',
        'Increase average session length with behavior feedback',
      ]}
      stepsTitle="How it works"
      steps={[
        'Capture gameplay sessions and context switches',
        'Analyze where engagement collapses in progression',
        'Tune balancing and reward loops with hard evidence',
      ]}
    />
  )
}
