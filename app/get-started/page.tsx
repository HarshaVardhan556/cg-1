 'use client'

import dynamic from 'next/dynamic'

const GetStartedClient = dynamic(() => import('./GetStartedClient'), {
  ssr: false,
})

export default function GetStartedPage() {
  return <GetStartedClient />
}
