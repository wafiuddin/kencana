<script lang="ts">
  import type { Mode, KcOption } from '@kaikid/kencana'

  let mode = $state<Mode>('suria')
  let options = $state<KcOption[]>([{ value: 'wau', label: 'Kite' }])
  let motif = $state('')
  let result = $state('')

  function night() {
    mode = 'purnama'
    options = [...options, { value: 'perahu', label: 'Boat' }]
  }

  function submit(event: SubmitEvent) {
    event.preventDefault()
    result = String(new FormData(event.target as HTMLFormElement).get('motif'))
  }
</script>

<kc-theme theme="nila" {mode}>
  <kc-card>
    <strong slot="header">Workshop</strong>
    <button type="button" onclick={night}>Night</button>
    <form onsubmit={submit} onreset={() => (motif = '')}>
      <kc-select
        label="Motif"
        name="motif"
        placeholder="Choose"
        {options}
        onkc-change={(event: CustomEvent<string>) => (motif = event.detail)}
      ></kc-select>
      <kc-button type="submit">Join</kc-button>
      <kc-button type="reset">Reset</kc-button>
    </form>
    <output id="selection">{mode} {motif}</output>
    <output id="result">{result}</output>
  </kc-card>
</kc-theme>
