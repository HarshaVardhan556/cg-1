import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionStartupsPage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="Startups"
      titleGradient="Launch with confidence"
      subtitle="Use privacy-first behavioral intelligence to build retention from day one."
      featureTitle="Core Benefits"
      features={[
        'Fast integration with lightweight SDK',
        'Clear behavior signals without data overhead',
        'Growth decisions backed by session analytics',
      ]}
      stepsTitle="How it works"
      steps={[
        'Integrate Cognera in your mobile app',
        'Track engagement categories in early cohorts',
        'Iterate roadmap from behavior evidence',
      ]}
    />
  )
}
