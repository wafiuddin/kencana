import { Suspense } from 'react'
import Workshop from './workshop'

async function Notes() {
  const response = await fetch(process.env.WORKSHOP_VENUE_URL, { cache: 'no-store' })
  return <kc-text-field name="notes" label="Notes" hint={await response.text()}></kc-text-field>
}

export default async function Page({ searchParams }) {
  const { craft } = await searchParams
  return (
    <Workshop initial={craft === 'batik' ? 'batik' : 'wau'}>
      <Suspense fallback={<p>Loading venue</p>}>
        <Notes />
      </Suspense>
    </Workshop>
  )
}
