import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionSocialPage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="Social Platforms"
      titleGradient="Improve feed engagement"
      subtitle="Understand how users split attention between feed, messaging, and interaction surfaces."
      featureTitle="Key outcomes"
      features={[
        'Compare feed dwell time with messaging activity',
        'Track session-level re-engagement loops',
        'Tune ranking strategy with attention depth signals',
      ]}
      stepsTitle="How it works"
      steps={[
        'Collect session behavior data from social app flows',
        'Identify pattern shifts between feed and communication',
        'Optimize notification and ranking decisions',
      ]}
    />
  )
}
