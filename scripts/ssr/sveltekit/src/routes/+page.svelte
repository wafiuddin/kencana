<script>
  import { onMount } from 'svelte'
  import { page } from '$app/state'
  import '@kaikid/kencana/css'
  import { defineKencana } from '@kaikid/kencana'

  let { data } = $props()
  const initial = page.url.searchParams.get('craft') === 'batik' ? 'batik' : 'wau'
  let craft = $state(initial)
  let select

  onMount(() => {
    defineKencana()
    select.setAttribute('value', initial)
    select.options = [
      { label: 'Kite making', value: 'wau' },
      { label: 'Batik painting', value: 'batik' },
    ]
  })
</script>

<form onreset={() => craft = initial}>
  <h1>Workshop</h1>
  <kc-text-field name="name" label="Name"></kc-text-field>
  <kc-select
    bind:this={select}
    name="craft"
    label="Craft"
    value={initial}
    onkc-change={(event) => craft = event.detail}
  ></kc-select>
  <p id="choice">{craft}</p>
  {#await data.venue}
    <p>Loading venue</p>
  {:then venue}
    <kc-text-field name="notes" label="Notes" hint={venue}></kc-text-field>
  {/await}
  <kc-button type="reset">Reset</kc-button>
  <a href="/guide">View guide</a>
</form>
