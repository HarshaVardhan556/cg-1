import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { Server, Database, BarChart3, Zap, Lock, ArrowDownToLine } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Warehouse Native — Cognera',
  description: 'Send raw behavioral data directly into your data warehouse. BigQuery, Snowflake, Redshift, Databricks — all supported.',
}

export default function WarehousePage() {
  return (
    <ProductPageTemplate
      badge="Product · Warehouse Native"
      headline="Behavioral Data Straight"
      headlineAccent="To Your Warehouse."
      subhead="No middleware. No transformation tax. Cognera pipes raw behavioral event streams directly into BigQuery, Snowflake, Redshift, or Databricks — in your schema, in real time."
      stats={[
        { num: '4',     label: 'Warehouses Supported' },
        { num: '<30s',  label: 'Data Freshness' },
        { num: '100%',  label: 'Schema Ownership' },
        { num: 'Zero',  label: 'Data Lock-in' },
      ]}
      featuresTitle="True warehouse-native behavioral data pipelines"
      features={[
        {
          icon: <Server size={22} />,
          title: 'Direct Pipe Architecture',
          desc: 'Data flows directly from Cognera ingestion to your warehouse tables. No intermediate SaaS layer. No proprietary storage. Zero data-at-rest outside your cloud.',
        },
        {
          icon: <Database size={22} />,
          title: 'Schema Ownership',
          desc: 'Your warehouse, your schema. Cognera writes data in your defined table structure. Customize column names, data types, and partitioning strategies.',
        },
        {
          icon: <BarChart3 size={22} />,
          title: 'Backfill on Command',
          desc: 'Need historical behavioral data? Trigger a full backfill from the Cognera dashboard. All behavioral events from your retention window loaded into warehouse tables on demand.',
        },
        {
          icon: <Zap size={22} />,
          title: 'Real-Time Streaming',
          desc: 'Events arrive in your warehouse within 30 seconds of capture. No hourly batch jobs. No eventual consistency delays. Real-time behavioral truth.',
        },
        {
          icon: <Lock size={22} />,
          title: 'Privacy-Safe Transfer',
          desc: 'Data is anonymised before pipeline transfer. No PII in transit, no PII at rest in your warehouse tables. Pass your DPO review on day one.',
        },
        {
          icon: <ArrowDownToLine size={22} />,
          title: 'dbt & SQL Compatible',
          desc: 'Behavioral data lands in standard warehouse tables. Compatible with dbt, Looker, Metabase, and any SQL analytics tool your team already uses.',
        },
      ]}
      steps={[
        {
          num: '01',
          title: 'Connect your warehouse credentials',
          desc: 'Provide your warehouse connection details from the Cognera dashboard. We support BigQuery service accounts, Snowflake key pairs, Redshift IAM roles, and Databricks tokens.',
        },
        {
          num: '02',
          title: 'Define your target schema',
          desc: 'Map Cognera behavioral event fields to your warehouse schema. Or import your existing schema and let Cognera auto-map fields intelligently.',
        },
        {
          num: '03',
          title: 'Events flow in real time',
          desc: 'Behavioral events stream into your warehouse within 30 seconds. Query live behavioral data with any SQL tool. Build dbt models on top from day one.',
        },
      ]}
      ctaTitle="Your data. Your warehouse. Your rules."
      ctaDesc="Stop paying for proprietary behavioral storage. Bring Cognera signals into the stack you already own."
      gradientFrom="#F97316"
      gradientTo="#EF4444"
      accentColor="#F97316"
    />
  )
}
