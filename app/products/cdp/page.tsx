import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function ProductCdpPage() {
  return (
    <DetailPageTemplate
      tag="PRODUCT"
      title="Behaviour Cohorts"
      titleGradient="Zero-PII segmentation"
      subtitle="Segment users by behavior patterns instead of personal identity signals."
      featureTitle="Core Features"
      features={[
        'Pattern-based grouping from category behavior',
        'No-PII segmentation by design',
        'Cross-segment comparison for retention and growth',
      ]}
      stepsTitle="How it works"
      steps={[
        'Capture session patterns and category intensity',
        'Group users into behavior cohorts without PII',
        'Compare outcomes and activate targeted interventions',
      ]}
    />
  )
}
