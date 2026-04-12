import DetailPageTemplate from '@/components/DetailPageTemplate'

export default function SolutionEnterprisePage() {
  return (
    <DetailPageTemplate
      tag="SOLUTION"
      title="Enterprise"
      titleGradient="Scale globally"
      subtitle="Operationalize category-level behavioral intelligence across markets and product lines."
      featureTitle="Core Benefits"
      features={[
        'Standardised data model across business units',
        'No-PII compliance aligned for enterprise governance',
        'API and export tooling for large analytics stacks',
      ]}
      stepsTitle="How it works"
      steps={[
        'Deploy Cognera across apps and regions',
        'Unify engagement reporting through standard categories',
        'Integrate output into enterprise BI and activation',
      ]}
    />
  )
}
