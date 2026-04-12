import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionFintechPage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="FinTech"
      titleGradient="Understand financial behaviour"
      subtitle="Detect switching triggers and churn risk in high-intent financial sessions."
      featureTitle="Key outcomes"
      features={[
        'Map finance-category switching and session exits',
        'Identify high-risk churn behavior sequences',
        'Improve retention with intervention timing',
      ]}
      stepsTitle="How it works"
      steps={[
        'Integrate SDK and capture behavior sessions',
        'Classify finance intent and competitor switching events',
        'Trigger retention actions from data-backed patterns',
      ]}
    />
  )
}
