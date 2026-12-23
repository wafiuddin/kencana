<script setup lang="ts">
import { ref } from 'vue'
import { KcButton, KcIcon } from '../../components'

import '@fontsource-variable/dancing-script/wght.css'
import '../../assets/css/signature.css'

const signature = ref('Terima kasih')
const rumi = ref('Kencana')
const jawi = ref('کنچان')

function reset() {
  signature.value = 'Terima kasih'
  rumi.value = 'Kencana'
  jawi.value = 'کنچان'
}
</script>

<template>
  <p>
    The curves of Cormorant Upright echo the wings of a wau bulan. The Jawi dots in Noto Naskh
    Arabic repeat the diamonds of the woven border.
  </p>
  <div class="specimen">
    <div class="head">
      <span>Try a title or a signature.</span>
      <KcButton size="sm" variant="ghost" @click="reset">Reset samples</KcButton>
    </div>
    <div class="titles">
      <label>
        <span>Rumi <KcIcon name="edit" :size="15" /></span>
        <input v-model="rumi" class="kc-title" lang="ms-Latn" dir="ltr" spellcheck="false" />
        <strong>Cormorant Upright</strong>
        <code>--kc-title</code>
      </label>
      <label>
        <span>Jawi <KcIcon name="edit" :size="15" /></span>
        <input v-model="jawi" class="kc-title" lang="ms-Arab" dir="rtl" spellcheck="false" />
        <strong>Noto Naskh Arabic</strong>
        <code>--kc-jawi</code>
      </label>
      <label>
        <span>Signature <KcIcon name="edit" :size="15" /></span>
        <input
          v-model="signature"
          class="kc-cursive"
          lang="ms-Latn"
          dir="ltr"
          spellcheck="false"
        />
        <strong>Dancing Script</strong>
        <code>--kc-cursive</code>
      </label>
    </div>
  </div>
  <p>
    For short dedications, import <code>@kaikid/kencana/css/cursive.css</code> and apply
    <code>class="kc-cursive"</code>.
  </p>
  <div class="roles">
    <div>
      <span>Heading · Cormorant Garamond</span>
      <b lang="ms">Seni Tenunan</b>
      <code>--kc-display</code>
    </div>
    <div>
      <span>Body and controls · DM Sans</span>
      <p>Gold thread catches the light as the shuttle crosses the loom.</p>
      <code>--kc-font</code>
    </div>
    <div>
      <span>Code · System mono</span>
      <code class="sample">var(--kc-brand)</code>
      <code>--kc-mono</code>
    </div>
  </div>
</template>

<style scoped>
p {
  color: var(--kc-muted);
  margin: 0.5rem 0 1.25rem;
  text-wrap: balance;
}
.specimen,
.roles > div {
  background: var(--kc-paper);
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius-lg);
}
.specimen {
  overflow: hidden;
}
.specimen::before {
  content: '';
  display: block;
  height: 1rem;
  background: var(--kc-gold);
  mask: url('../../assets/brand/songket.svg') center / auto 100% repeat-x;
}
.head,
label span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.head {
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 1rem 1.25rem 0;
  color: var(--kc-muted);
  font-size: 0.9375rem;
}
.titles,
.roles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
.titles {
  padding: 1.25rem;
  gap: 1.75rem;
}
label {
  display: grid;
  justify-items: center;
  container-type: inline-size;
  min-width: 0;
  cursor: text;
}
label span {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--kc-muted);
}
input.kc-title,
input.kc-cursive {
  width: 100%;
  box-sizing: border-box;
  min-width: 0;
  height: clamp(6rem, 30cqi, 8.5rem);
  padding: 0;
  margin: 0.375rem 0 1.125rem;
  border: 0;
  border-bottom: 1px solid var(--kc-line);
  border-radius: 0;
  background: transparent;
  color: var(--kc-brand);
  font-size: clamp(2.75rem, 19cqi, 5.25rem);
  text-align: center;
}
input.kc-cursive {
  font-size: clamp(1.75rem, 15cqi, 4rem);
}
input:lang(ms-Arab) {
  color: var(--kc-gold-ink);
}
input:hover {
  border-color: var(--kc-brand);
}
input:focus-visible {
  outline: 2px solid var(--kc-focus);
  outline-offset: 3px;
}
strong {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.375rem;
}
code {
  font: 0.8125rem/1.5 var(--kc-mono);
  color: var(--kc-muted);
}
.roles {
  margin-top: 1rem;
}
.roles > div {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem;
}
.roles span {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--kc-muted);
}
.roles b {
  font: 700 2.125rem/1.15 var(--kc-display);
  letter-spacing: -0.015em;
}
.roles p,
.sample {
  margin: 0;
  color: var(--kc-ink);
}
.sample {
  font-size: 1.125rem;
}
</style>
