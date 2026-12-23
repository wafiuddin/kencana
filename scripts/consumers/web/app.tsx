import { useState } from 'react'
import { defineKencana, type KencanaElements } from '@kaikid/kencana/react'
import type { Mode } from '@kaikid/kencana/tokens'
import type { IconName } from '@kaikid/kencana/icons'

defineKencana()
const field: KencanaElements['kc-select'] = document.createElement('kc-select')
const icon: IconName = 'wau'
const options = [{ label: 'Kite', value: 'wau' }]
field.options = options
const nightOptions = [...options, { label: 'Boat', value: 'perahu' }]

export function App() {
  const [mode, setMode] = useState<Mode>('suria')
  const [motif, setMotif] = useState('')
  const [result, setResult] = useState('')
  return (
    <kc-theme theme="nila" mode={mode}>
      <kc-card>
        <strong slot="header">Workshop</strong>
        <kc-button icon={icon} onClick={() => setMode('purnama')}>
          Night
        </kc-button>
        <kc-divider decorative motif="anyaman" />
        <form
          onReset={() => setMotif('')}
          onSubmit={(event) => {
            event.preventDefault()
            setResult(String(new FormData(event.currentTarget).get('motif')))
          }}
        >
          <kc-select
            label="Motif"
            name="motif"
            placeholder="Choose"
            options={mode === 'suria' ? options : nightOptions}
            value={motif}
            onkc-change={(event) => setMotif(event.detail)}
          />
          <kc-button type="submit">Join</kc-button>
          <kc-button type="reset">Reset</kc-button>
        </form>
        <output id="selection">
          {mode} {motif}
        </output>
        <output id="result">{result}</output>
      </kc-card>
    </kc-theme>
  )
}
