import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function ProductSessionReplayPage() {
  return (
    <DetailPageTemplate
      tag="PRODUCT"
      title="Session Intelligence"
      titleGradient="Understand session patterns"
      subtitle="Deep visibility into app switching behavior, focus windows, and category transitions."
      featureTitle="Core Features"
      features={[
        'App switching flow mapping per session',
        'Focus duration visibility per category',
        'Category transition patterns over time',
      ]}
      stepsTitle="How it works"
      steps={[
        'Capture user activity windows as session events',
        'Measure sequence and duration of category transitions',
        'Identify friction points and optimize session journeys',
      ]}
    />
  )
}
