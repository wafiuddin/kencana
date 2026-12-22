<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <svg viewBox="0 0 1600 232" preserveAspectRatio="none" aria-hidden="true" fill="currentColor">
    <defs>
      <path
        :id="id + '-frond'"
        d="M0 0Q12-36 67-8Q50-14 42-13L47-9L36-12L40-7L29-11L34-6L24-9L26-4L18-8L20-3L13-6L14-1L9-4L10 0Z"
      />
      <g :id="id + '-palm'">
        <path d="M-8 0Q-24-60 0-122Q-16-54 2 0Z" />
        <g transform="translate(0 -120)">
          <use
            v-for="angle in [35, 71, -8, -47]"
            :key="angle"
            :href="'#' + id + '-frond'"
            :transform="'rotate(' + angle + ')'"
          />
          <g transform="scale(-.89 1)">
            <use
              v-for="angle in [2, 38, 74, -30]"
              :key="angle"
              :href="'#' + id + '-frond'"
              :transform="'rotate(' + angle + ')'"
            />
          </g>
          <circle r="5" cy="3" />
        </g>
      </g>
      <g :id="id + '-house'">
        <path d="M0-27H99V-10H0ZM2-10H6V2H2ZM24-10H27V2H24ZM59-10H63V2H59ZM92-10H96V2H92Z" />
        <path d="M-9-24Q7-30 21-60L20-66L24-59H86L90-64L88-58Q94-39 111-24Z" />
        <path
          d="M-6-23Q6-30 22-55Q37-31 51-24H106M1-11H98"
          stroke="var(--roof-trim, var(--kc-canvas))"
          stroke-width="1.4"
          fill="none"
          opacity=".85"
        />
        <path
          fill="var(--windows, var(--kc-gold))"
          d="M17-27H23V-16H17ZM25-27H31V-16H25ZM59-21H66V-15H59ZM70-21H77V-15H70ZM82-21H89V-15H82Z"
        />
        <path
          d="M51-10L42 1M59-10L50 1M46-4H55M44-1H52M49-7H57"
          stroke="currentColor"
          stroke-width="2"
        />
      </g>
      <g :id="id + '-grove'">
        <path
          d="M0 0Q1-12 14-8Q22-22 36-17Q40-32 48-24Q56-36 66-22Q76-26 79-14Q93-24 101-10Q111-16 114-10Q126-20 131-8Q144-11 147 0Z"
        />
        <path
          d="M0 0L-8-13L4-7L3-18L9-9L19-17L12 0ZM108-1Q108-20 119-28L115-18L131-28L121-11L143-19L132-2Z"
        />
      </g>
    </defs>
    <!-- Distant ridges and the far shore. -->
    <path
      opacity=".09"
      d="M0 78L52 103L73 97L155 134L195 136L254 155L315 148L378 151L449 133L516 143L567 137L657 114L690 121L762 92L784 94L829 73L859 79L949 122L1006 108L1105 125L1235 80L1288 88L1362 55L1402 61L1490 23L1510 26L1560 3L1600 9V194H0Z"
    />
    <path
      opacity=".12"
      d="M0 139L32 131L60 148L113 131L214 150L284 145L374 170L419 158L532 156L611 136L652 142L726 126L756 110L822 126L890 113L921 123L981 104L1042 118L1190 127L1268 92L1312 93L1400 67L1420 70L1510 46L1546 55L1600 45V196H0Z"
    />
    <path
      opacity=".21"
      d="M0 126L65 153L185 170L233 164L332 177L488 168L535 176L667 147L770 158L821 149L945 168L1067 135L1121 147L1184 136L1298 115L1356 106L1430 109L1502 93L1551 73L1600 60V193H0Z"
    />
    <g opacity=".33">
      <use
        v-for="n in 13"
        :key="n"
        :href="'#' + id + '-grove'"
        :transform="
          'translate(' + (n * 130 - 146) + ' 191) scale(1 ' + (0.35 + (n % 4) * 0.13) + ')'
        "
      />
    </g>
    <path opacity=".34" d="M0 187Q370 175 530 191H1160Q1480 163 1600 169V196H0Z" />
    <path opacity=".17" d="M0 194H1600V232H0Z" />
    <!-- Timber houses on stilts, with coconut palms at either end of the river. -->
    <g color="var(--near-bank, var(--kc-brand))" fill="currentColor">
      <g opacity=".72">
        <use :href="'#' + id + '-palm'" transform="translate(214 182) scale(-.34 .37)" />
        <use :href="'#' + id + '-palm'" transform="translate(230 182) rotate(-7) scale(.26)" />
        <use :href="'#' + id + '-house'" transform="translate(141 184) scale(.72)" />
        <use :href="'#' + id + '-house'" transform="translate(246 183) scale(.52)" />
        <use :href="'#' + id + '-grove'" transform="translate(252 192) scale(.87 .5)" />
        <use :href="'#' + id + '-grove'" transform="translate(100 190) scale(.7)" />
        <use :href="'#' + id + '-house'" transform="translate(1244 188) scale(.68)" />
        <use :href="'#' + id + '-grove'" transform="translate(1176 192) scale(.67 .38)" />
        <use :href="'#' + id + '-palm'" transform="translate(1324 179) rotate(9) scale(.5)" />
      </g>
      <g opacity=".88">
        <use :href="'#' + id + '-house'" transform="translate(1360 188) scale(.95)" />
        <use :href="'#' + id + '-house'" transform="translate(1474 187) scale(.72)" />
        <use :href="'#' + id + '-grove'" transform="translate(1278 190) scale(.66 .72)" />
        <use :href="'#' + id + '-grove'" transform="translate(1441 190) scale(1.15 .84)" />
        <use :href="'#' + id + '-palm'" transform="translate(1516 186) rotate(-10) scale(.84)" />
        <path d="M980 204Q1254 192 1302 186H1600V232H1244L1339 214Z" />
      </g>
      <g fill="none" stroke="var(--kc-canvas)" opacity=".86" stroke-width="2">
        <path
          d="M332 193H492M502 193H675M324 199H402M462 202H558M1204 197H999M905 196H766M738 196H701M638 207H796M901 213H1133M796 219H946M686 225H846M1038 223H1205M530 218H604M1261 209H1153M851 207H878M415 210H496"
        />
        <path
          stroke="var(--kc-gold)"
          d="M697 210H795M821 212H861M727 219H767M991 218H1015M699 229H752M546 207H593"
        />
      </g>
      <path
        d="M0 181L80 186Q172 194 248 192L397 198L329 202L506 206L467 210L642 220L545 224L691 232H0Z"
      />
      <use :href="'#' + id + '-palm'" transform="translate(4 197) rotate(12) scale(.74)" />
      <use :href="'#' + id + '-palm'" transform="translate(74 202) rotate(-8) scale(.47)" />
      <use :href="'#' + id + '-grove'" transform="translate(0 198) scale(1.3)" />
      <use :href="'#' + id + '-grove'" transform="translate(136 199) scale(1.03 .5)" />
      <use :href="'#' + id + '-palm'" transform="translate(1581 196) rotate(-5) scale(1.17)" />
      <use :href="'#' + id + '-grove'" transform="translate(1536 197)" />
    </g>
  </svg>
</template>
<style scoped>
svg {
  position: absolute;
  inset: auto 0 16px;
  width: 100%;
  height: min(14.5vw, 15rem);
  color: var(--kc-brand);
  pointer-events: none;
}
@media (max-width: 48rem) {
  svg {
    width: 166%;
    left: -66%;
    height: 24vw;
  }
}
</style>
