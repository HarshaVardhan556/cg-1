import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function ProductFeaturesPage() {
  return (
    <DetailPageTemplate
      tag="PRODUCT"
      title="Category Insights"
      titleGradient="15 standardised categories"
      subtitle="Consistent categorisation so every client and dashboard reads behavior the same way."
      featureTitle="Core Features"
      features={[
        '15 category framework for app usage classification',
        'Global classification consistency across user bases',
        'Cross-client comparability for product decisions',
      ]}
      stepsTitle="How it works"
      steps={[
        'Map each tracked app to one standard category',
        'Aggregate category trends over sessions and cohorts',
        'Use unified taxonomy for reliable benchmarking',
      ]}
    />
  )
}
