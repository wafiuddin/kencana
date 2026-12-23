'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { defineKencana } from '@kaikid/kencana'

export default function Workshop({ initial, children }) {
  const select = useRef(null)
  const [craft, setCraft] = useState(initial)

  useEffect(() => {
    defineKencana()
    const field = select.current
    // A client-side mount may write only the current value property.
    field.setAttribute('value', initial)
    field.options = [
      { label: 'Kite making', value: 'wau' },
      { label: 'Batik painting', value: 'batik' },
    ]
    // Hydration can reuse the server node without binding a JSX custom event.
    const changed = (event) => setCraft(event.detail)
    field.addEventListener('kc-change', changed)
    return () => field.removeEventListener('kc-change', changed)
  }, [initial])

  return (
    <form onReset={() => setCraft(initial)}>
      <h1>Workshop</h1>
      <kc-text-field name="name" label="Name"></kc-text-field>
      <kc-select ref={select} name="craft" label="Craft" value={initial}></kc-select>
      <p id="choice">{craft}</p>
      {children}
      <kc-button type="reset">Reset</kc-button>
      <Link href="/guide">View guide</Link>
    </form>
  )
}
