import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function ProductWarehousePage() {
  return (
    <DetailPageTemplate
      tag="PRODUCT"
      title="API & Exports"
      titleGradient="Connect to your stack"
      subtitle="Use REST API, webhooks, and exports to bring behavior data into existing workflows."
      featureTitle="Core Features"
      features={[
        'REST API with robust filtering and pagination',
        'Webhook events for real-time delivery',
        'CSV and PDF export for reporting pipelines',
      ]}
      stepsTitle="How it works"
      steps={[
        'Authenticate requests with your secure API key',
        'Query category and session datasets programmatically',
        'Sync into BI tools, warehouses, and notifications',
      ]}
    />
  )
}
