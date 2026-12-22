<script setup lang="ts">
import { computed, useId } from 'vue'
import { KcIcon, KcTheme, palettes, themeNames, type Mode, type ThemeName } from '../../index'
import CodeBlock from './CodeBlock.vue'
import { themeGuide } from './themeGuide'

const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const emit = defineEmits<{ select: [name: ThemeName] }>()
const group = useId()
const roles = ['brand', 'gold', 'clay', 'tint', 'soft'] as const
const example = computed(
  () => `<KcTheme theme="${props.theme}" mode="${props.mode}">
  <KcButton>Save</KcButton>
</KcTheme>`,
)
</script>

<template>
  <section class="theme-gallery">
    <div class="intro">
      <div>
        <h1 class="kc-title">Themes</h1>
        <p>
          Choose from sixteen palettes. Suria takes its light from the sun and Purnama its glow
          from the full moon. You’re viewing
          {{ mode === 'suria' ? 'Suria (light)' : 'Purnama (dark)' }}.
        </p>
      </div>
      <CodeBlock :key="example" :code="example" />
    </div>

    <div class="choices" role="radiogroup" aria-label="Choose a theme">
      <KcTheme v-for="name in themeNames" :key="name" :theme="name" :mode="mode" class="tile">
        <label class="preview" :class="{ selected: theme === name }">
          <span class="art" aria-hidden="true">
            <svg viewBox="0 0 120 120" focusable="false">
              <g v-if="name === 'zamrud'">
                <path d="M60 16Q30 23 13 52Q44 48 60 73Q76 48 107 52Q90 23 60 16Z" />
                <path d="M26 69Q60 95 94 69Q87 101 60 101T26 69ZM60 12V106" />
                <path
                  class="thread"
                  d="M23 46Q46 28 60 32T97 46M36 84Q60 101 84 84M60 40l9 10-9 10-9-10Z"
                />
                <path class="gilt" d="M34 42l6-5 6 5-6 5Zm40 0 6-5 6 5-6 5ZM57 50l3-4 3 4-3 4Z" />
              </g>
              <g v-else-if="name === 'samudera'">
                <circle class="gilt" cx="83" cy="38" r="12" />
                <path
                  d="M15 71Q59 80 105 67L91 84H28ZM55 69V19Q50 42 22 62Q44 58 55 69ZM62 37L87 63L62 69Z"
                />
                <path
                  class="thread"
                  d="M17 92q9 5 18 0t18 0t18 0t18 0t18 0M32 100q9-5 18 0t18 0t18 0M33 56Q47 53 50 57"
                />
              </g>
              <g v-else-if="name === 'delima'">
                <path
                  d="M51 32L43 20L55 24L60 14L65 24L77 20L69 32C105 37 108 99 60 102C12 99 15 37 51 32ZM51 32Q60 36 69 32"
                />
                <path
                  d="M60 42C20 40 27 96 60 93C93 96 100 40 60 42ZM60 42V61M60 61L36 75M60 61L84 75"
                />
                <g v-for="i in 3" :key="i" :transform="`rotate(${i * 120} 60 65)`" class="gilt">
                  <path d="M59 72q-1 12-7 8t7-8Zm2 0q1 12 7 8t-7-8Zm-1 8q7 9 0 9t0-9Z" />
                </g>
              </g>
              <g v-else-if="name === 'nila'">
                <g v-for="i in 8" :key="i" :transform="`rotate(${i * 45} 60 60)`">
                  <path d="M60 12Q79 30 60 50Q41 30 60 12Z" />
                  <path class="gilt" d="M60 21Q68 31 60 40Q52 31 60 21Z" />
                  <circle class="gilt" cx="75" cy="24" r="2.3" />
                </g>
                <path d="M60 53L67 60L60 67L53 60Z" />
              </g>
              <g v-else-if="name === 'padi'">
                <path
                  d="M27 101Q41 50 87 29M33 82Q17 65 24 43Q35 55 33 82ZM38 87Q55 70 90 78Q65 79 38 87Z"
                />
                <g class="gilt">
                  <path
                    d="M41 63Q29 51 41 35Q51 53 41 63ZM52 49Q45 32 61 21Q65 39 52 49ZM68 36Q68 20 85 16Q84 30 68 36Z"
                  />
                  <path
                    d="M44 64Q60 54 76 68Q56 76 44 64ZM57 51Q74 41 88 57Q70 63 57 51ZM73 39Q90 32 100 49Q80 50 73 39ZM85 29Q98 17 108 27Q99 36 85 29Z"
                  />
                </g>
              </g>
              <g v-else-if="name === 'tanah'">
                <path
                  d="M42 24H78V30H42ZM47 30C47 48 25 44 25 67Q25 91 45 98H75Q95 91 95 67C95 44 73 48 73 30M42 42H78M37 94H83"
                />
                <path
                  class="thread"
                  d="M29 55H91M29 81H91M25 68L37 59L49 68L60 59L71 68L83 59L95 68L83 77L71 68L60 77L49 68L37 77Z"
                />
                <path class="gilt" d="M31 68l6-4 6 4-6 4Zm23 0 6-4 6 4-6 4Zm23 0 6-4 6 4-6 4Z" />
              </g>
              <g v-else-if="name === 'orkid'">
                <path
                  d="M45 38C29 7 91 7 75 38M40 69C16 93 43 103 53 84M80 69C104 93 77 103 67 84"
                />
                <path
                  d="M57 58C40 19 6 27 14 50C21 73 37 73 49 65M63 58C80 19 114 27 106 50C99 73 83 73 71 65"
                />
                <path
                  class="thread"
                  d="M60 29V48M25 43Q42 45 50 58M95 43Q78 45 70 58M59 62C39 49 37 67 52 73C43 90 60 105 68 88Q72 83 68 73C83 67 81 49 61 62"
                />
                <path
                  class="gilt"
                  d="M60 66Q48 52 60 51Q72 52 60 66ZM60 71Q51 85 60 88Q69 85 60 71Z"
                />
              </g>
              <g v-else-if="name === 'kenanga'">
                <g v-for="i in 6" :key="i" :transform="`rotate(${i * 60} 60 60)`">
                  <path d="M57 51C33 34 65 24 55 10C77 25 57 33 63 51" />
                  <path class="thread" d="M56 44Q51 38 60 26" />
                </g>
                <circle cx="60" cy="60" r="10" />
                <circle class="gilt" cx="60" cy="60" r="4.5" />
              </g>
              <g v-else-if="name === 'timah'">
                <ellipse cx="60" cy="34" rx="35" ry="7" />
                <path
                  d="M25 34C27 66 46 72 55 74V87L38 94Q60 103 82 94L65 87V74C74 72 93 66 95 34ZM55 74H65M55 87H65"
                />
                <path
                  class="thread"
                  d="M33 45Q37 60 48 65M43 48L48 59M83 45Q80 59 69 65M71 48L68 59M60 48V64M85 11Q85 21 76 21Q85 21 85 31Q85 21 94 21Q85 21 85 11Z"
                />
              </g>
              <g v-else-if="name === 'bakau'">
                <path
                  d="M56 39V56C56 77 28 64 23 91M64 39V56C64 77 92 64 97 91M60 66C59 78 40 75 37 95M60 66C61 78 80 75 83 95M60 71V95"
                />
                <path
                  d="M57 54Q47 41 37 41M63 54Q73 41 83 41M39 72Q29 74 19 68M81 72Q91 74 101 68"
                />
                <path
                  class="gilt"
                  d="M60 47Q38 30 60 11Q82 30 60 47ZM48 45Q23 45 17 23Q41 23 48 45ZM72 45Q97 45 103 23Q79 23 72 45ZM42 49Q27 65 12 50Q24 39 42 49ZM78 49Q93 65 108 50Q96 39 78 49Z"
                />
                <path class="thread" d="M12 91H29M91 91H108M30 96H46M74 96H90M45 102H75" />
              </g>
              <g v-else-if="name === 'tekat'">
                <g v-for="i in 12" :key="i" :transform="`rotate(${i * 30} 60 40)`">
                  <path class="gilt" d="M60 32C48 12 68 3 64 20Q63 26 60 32Z" />
                  <path d="M65 28Q70 20 69 15" />
                </g>
                <circle cx="60" cy="40" r="5" />
                <path d="M61 67Q72 90 45 104M63 81Q45 89 35 74T17 66M61 94Q79 92 83 80T101 70" />
                <path
                  class="gilt"
                  d="M57 79Q51 63 32 61Q37 77 57 79ZM49 88Q36 81 24 93Q38 99 49 88ZM69 84Q89 78 94 57Q75 59 69 84ZM77 94Q94 87 99 98Q88 102 77 94Z"
                />
                <path class="thread" d="M22 34V48M15 41H29M99 29V43M92 36H106" />
              </g>
              <g v-else-if="name === 'nyonya'">
                <circle cx="60" cy="60" r="46" />
                <circle cx="60" cy="60" r="34" />
                <g v-for="i in 12" :key="i" :transform="`rotate(${i * 30} 60 60)`">
                  <path class="gilt" d="M52 21Q59 13 68 21Q61 27 52 21Z" />
                </g>
                <path
                  d="M60 63C45 66 36 52 40 45Q47 45 52 49Q51 40 60 35Q69 40 68 49Q73 45 80 45C84 52 75 66 60 63ZM60 63Q48 53 60 45Q72 53 60 63Z"
                />
                <path d="M60 63Q62 79 51 87M59 80Q64 72 74 74" />
                <path
                  class="gilt"
                  d="M55 76Q40 79 35 62Q51 62 55 76ZM66 70Q69 56 86 59Q81 71 66 70ZM64 81Q74 72 81 79Q72 87 64 81Z"
                />
              </g>
              <g v-else-if="name === 'cengal'">
                <path
                  d="M15 22H105V98H15ZM21 40Q33 40 33 28H87Q87 40 99 40V80Q87 80 87 92H33Q33 80 21 80Z"
                />
                <g
                  v-for="side in [1, -1]"
                  :key="side"
                  :transform="`translate(60 0) scale(${side} 1)`"
                >
                  <path
                    d="M0 87Q1 71 15 64C41 51 23 34 14 46Q10 53 18 53M4 73C21 88 38 75 29 66Q23 61 20 69"
                  />
                  <path
                    class="gilt"
                    d="M5 65Q-2 47 14 39Q7 49 12 58ZM26 59Q26 46 36 43Q37 55 26 59ZM9 83Q22 78 29 88Q16 91 9 83Z"
                  />
                </g>
                <path class="thread" d="M60 33L65 39L60 45L55 39Z" />
              </g>
              <g v-else-if="name === 'pua'">
                <path
                  d="M17 16H103V22H17ZM17 86H103V92H17ZM29 22V86M91 22V86M29 45H91M29 79H91M36 45V79M84 45V79"
                />
                <path class="thread" d="M29 39H91M40 51H80M40 74H80" />
                <path v-for="i in 8" :key="i" :d="`M${24 + i * 8} 22v6m0 11v6m0 47v10`" />
                <path
                  class="gilt"
                  d="M40 56L50 63L60 56L70 63L80 56V64L70 71L60 64L50 71L40 64Z"
                />
                <path d="M12 33L28 28H92L108 33L92 38H28Z" />
                <path class="thread" d="M43 33H77" />
              </g>
              <g v-else-if="name === 'lepa'">
                <path
                  d="M11 65Q53 80 109 59Q99 79 85 85H33Q20 82 11 65ZM32 70V53M79 67V53M27 53L39 43H73L85 53ZM60 43V12M24 68V28M96 63V25"
                />
                <path
                  class="gilt"
                  d="M60 13L88 21L60 30ZM24 28L42 34L24 40ZM96 25L78 31L96 37Z"
                />
                <path
                  class="thread"
                  d="M24 41L60 32L96 41M22 74Q58 88 98 69M16 92H35M44 92H77M85 92H106M30 100H56M64 100H92"
                />
                <path v-for="i in 4" :key="i" :d="`M${30 + i * 10} 54v10l-7-10`" class="gilt" />
              </g>
              <g v-else-if="name === 'sayong'">
                <path
                  d="M51 20Q60 6 69 20M49 20H71V25H49ZM54 25C54 31 44 33 46 41Q47 46 52 49V55C24 61 21 89 44 98V103H76V98C99 89 96 61 68 55V49Q73 46 74 41C76 33 66 31 66 25M52 49H68M52 55H68M44 98H76"
                />
                <path
                  class="thread"
                  d="M46 39Q60 45 74 39M36 66Q60 75 84 66M31 82Q60 94 89 82M52 61Q60 64 68 61"
                />
                <g
                  v-for="i in 5"
                  :key="i"
                  :transform="`translate(${24 + i * 12} ${79 - (i - 3) ** 2})`"
                >
                  <path class="gilt" d="M0-6L4 0L0 6L-4 0Z" />
                </g>
                <path
                  class="thread"
                  d="M28 28Q17 43 28 43Q39 43 28 28ZM91 37Q81 51 91 51Q101 51 91 37Z"
                />
              </g>
            </svg>
          </span>
          <span class="details">
            <span class="heading">
              {{ themeGuide[name].name }}
              <span class="kc-choice">
                <input
                  class="kc-choice__input"
                  type="radio"
                  :name="group"
                  :value="name"
                  :checked="theme === name"
                  :aria-label="themeGuide[name].name"
                  :aria-describedby="group + '-' + name"
                  @change="emit('select', name)"
                />
                <span class="kc-choice__face">
                  <KcIcon v-if="theme === name" name="check" :size="16" />
                </span>
              </span>
            </span>
            <span :id="group + '-' + name" class="inspiration">
              {{ themeGuide[name].inspiration }}
            </span>
            <span class="colors">
              <span class="strip" aria-hidden="true">
                <span
                  v-for="role in roles"
                  :key="role"
                  :style="{ backgroundColor: palettes[name][mode][role] }"
                />
              </span>
              <code>{{ palettes[name][mode].brand.toUpperCase() }}</code>
            </span>
          </span>
        </label>
      </KcTheme>
    </div>
  </section>
</template>

<style scoped>
.theme-gallery {
  max-width: 68rem;
  margin-inline: auto;
  color: var(--kc-ink);
  font: 400 1rem/1.55 var(--kc-font);
  overflow-wrap: anywhere;
}
.intro,
.choices {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 26rem), 1fr));
  gap: 1.25rem;
}
.intro {
  align-items: center;
  margin-bottom: 2rem;
}
p {
  margin: 0.625rem 0 0;
  max-width: 44ch;
  color: var(--kc-muted);
}
.tile {
  display: grid;
  border-radius: var(--kc-radius-lg);
  container-type: inline-size;
  min-width: 0;
}
.preview {
  display: grid;
  cursor: pointer;
  grid-template-columns: min(30%, 10rem) minmax(0, 1fr);
  border-radius: var(--kc-radius-lg);
  border: 1px solid var(--kc-line);
  overflow: hidden;
  background: var(--kc-paper);
  transition:
    border-color var(--kc-duration),
    box-shadow var(--kc-duration);
}
.art {
  --thread: color-mix(in srgb, var(--kc-gold), var(--kc-on-brand) 22%);
  display: grid;
  place-items: center;
  position: relative;
  padding-block: 1.625rem;
  background: var(--kc-brand);
  color: var(--kc-on-brand);
}
[data-kc-mode='purnama'].tile .art {
  --thread: color-mix(in srgb, var(--kc-gold), var(--kc-on-brand) 60%);
}
.art::before,
.art::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  height: 1.125rem;
  background: var(--thread);
  mask: url('../../assets/brand/songket.svg') center / auto 100% repeat-x;
  opacity: 0.65;
}
.art::before {
  top: 0.25rem;
}
.art::after {
  bottom: 0.25rem;
}
.art svg {
  display: block;
  width: min(94%, 8.5rem);
  stroke: currentColor;
  fill: none;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.thread {
  stroke: var(--thread);
}
.gilt {
  stroke: none;
  fill: var(--thread);
}
.details {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  padding: clamp(1rem, 4cqi, 1.5rem);
}
.heading,
.colors {
  display: flex;
  align-items: center;
}
.heading {
  justify-content: space-between;
  gap: 0.5rem;
  font: 570 1.625rem/1.15 var(--kc-display);
  color: var(--kc-brand);
  letter-spacing: -0.035em;
}
.kc-choice__face {
  border-radius: 50%;
}
.inspiration {
  font-size: 0.9375rem;
  color: var(--kc-muted);
}
.colors {
  margin-top: auto;
  padding-top: 0.625rem;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.strip {
  display: flex;
  width: min(100%, 8rem);
  height: 1.125rem;
  border-radius: var(--kc-radius-sm);
  overflow: hidden;
}
.strip span {
  flex: 1;
}
code {
  font: 0.8125rem var(--kc-mono);
  color: var(--kc-muted);
}
.preview:hover {
  border-color: var(--kc-brand);
  box-shadow: var(--kc-shadow);
}
.preview.selected {
  border-color: var(--kc-brand);
  box-shadow: inset 0 0 0 2px var(--kc-brand);
}
.preview:has(input:focus-visible) {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
@container (max-width: 23rem) {
  .heading {
    font-size: 1.375rem;
  }
  .strip {
    width: min(100%, 6rem);
  }
}
@container (max-width: 19rem) {
  .preview {
    grid-template-columns: minmax(0, 1fr);
  }
  .art {
    padding: 0;
  }
  .art svg {
    width: 6.5rem;
  }
  .art::before,
  .art::after {
    display: none;
  }
}
@media (forced-colors: active) {
  .preview.selected {
    outline: 2px solid Highlight;
  }
}
</style>
