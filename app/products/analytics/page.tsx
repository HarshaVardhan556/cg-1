import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function ProductAnalyticsPage() {
  return (
    <DetailPageTemplate
      tag="PRODUCT"
      title="Analytics"
      titleGradient="Understand user behavior"
      subtitle="Session-level screentime data across 15 app categories with reliable trend visibility."
      featureTitle="Core Features"
      features={[
        'Category-level tracking across all sessions',
        'Session scoring for engagement intensity',
        'Time-of-day analysis for attention mapping',
      ]}
      stepsTitle="How it works"
      steps={[
        'Collect session-level app usage data with Cognera SDK',
        'Classify each engagement into standardised categories',
        'Visualise trends and compare behavior segments in dashboard',
      ]}
    />
  )
}
