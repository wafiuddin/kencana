'use client'

import { useEffect, useRef, useState } from 'react'
import { defineKencana } from '@kaikid/kencana'

export default function Workshop({ initial }) {
  const select = useRef(null)
  const [craft, setCraft] = useState(initial)

  useEffect(() => {
    defineKencana()
    const field = select.current
    field.options = [
      { label: 'Kite making', value: 'wau' },
      { label: 'Batik painting', value: 'batik' },
    ]
    // Hydration can reuse the server node without binding a JSX custom event.
    const changed = (event) => setCraft(event.detail)
    field.addEventListener('kc-change', changed)
    return () => field.removeEventListener('kc-change', changed)
  }, [])

  return (
    <form onReset={() => setCraft(initial)}>
      <h1>Workshop</h1>
      <kc-text-field name="name" label="Name"></kc-text-field>
      <kc-select ref={select} name="craft" label="Craft" value={initial}></kc-select>
      <p id="choice">{craft}</p>
      <kc-button type="reset">Reset</kc-button>
    </form>
  )
}
