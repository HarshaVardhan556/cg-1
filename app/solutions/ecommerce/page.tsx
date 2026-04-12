import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionEcommercePage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="E-commerce"
      titleGradient="Reduce cart abandonment"
      subtitle="See where shoppers hesitate, switch context, and leave before checkout completion."
      featureTitle="Key outcomes"
      features={[
        'Track product, cart, and checkout attention windows',
        'Detect session drop-offs before conversion',
        'Compare shopping intent across behavior cohorts',
      ]}
      stepsTitle="How it works"
      steps={[
        'Capture commerce session streams with Cognera',
        'Classify user focus and interruption patterns',
        'Improve checkout and merchandising using insight loops',
      ]}
    />
  )
}
