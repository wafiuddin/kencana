<script setup lang="ts">
import type { ThemeName } from '../../composables/generated/tokens'
defineProps<{ theme: ThemeName }>()
</script>

<template>
  <svg viewBox="0 0 120 120" focusable="false">
    <g v-if="theme === 'zamrud'">
      <path d="M60 16Q30 23 13 52Q44 48 60 73Q76 48 107 52Q90 23 60 16Z" />
      <path d="M26 69Q60 95 94 69Q87 101 60 101T26 69ZM60 12V106" />
      <path
        class="thread"
        d="M23 46Q46 28 60 32T97 46M36 84Q60 101 84 84M60 40l9 10-9 10-9-10Z"
      />
      <path class="gilt" d="M34 42l6-5 6 5-6 5Zm40 0 6-5 6 5-6 5ZM57 50l3-4 3 4-3 4Z" />
    </g>
    <g v-else-if="theme === 'samudera'">
      <circle class="gilt" cx="83" cy="38" r="12" />
      <path
        d="M15 71Q59 80 105 67L91 84H28ZM55 69V19Q50 42 22 62Q44 58 55 69ZM62 37L87 63L62 69Z"
      />
      <path
        class="thread"
        d="M17 92q9 5 18 0t18 0t18 0t18 0t18 0M32 100q9-5 18 0t18 0t18 0M33 56Q47 53 50 57"
      />
    </g>
    <g v-else-if="theme === 'delima'">
      <path
        d="M51 32L43 20L55 24L60 14L65 24L77 20L69 32C105 37 108 99 60 102C12 99 15 37 51 32ZM51 32Q60 36 69 32"
      />
      <path d="M60 42C20 40 27 96 60 93C93 96 100 40 60 42ZM60 42V61M60 61L36 75M60 61L84 75" />
      <g v-for="i in 3" :key="i" :transform="`rotate(${i * 120} 60 65)`" class="gilt">
        <path d="M59 72q-1 12-7 8t7-8Zm2 0q1 12 7 8t-7-8Zm-1 8q7 9 0 9t0-9Z" />
      </g>
    </g>
    <g v-else-if="theme === 'nila'">
      <g v-for="i in 8" :key="i" :transform="`rotate(${i * 45} 60 60)`">
        <path d="M60 12Q79 30 60 50Q41 30 60 12Z" />
        <path class="gilt" d="M60 21Q68 31 60 40Q52 31 60 21Z" />
        <circle class="gilt" cx="75" cy="24" r="2.3" />
      </g>
      <path d="M60 53L67 60L60 67L53 60Z" />
    </g>
    <g v-else-if="theme === 'padi'">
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
    <g v-else-if="theme === 'tanah'">
      <path
        d="M42 24H78V30H42ZM47 30C47 48 25 44 25 67Q25 91 45 98H75Q95 91 95 67C95 44 73 48 73 30M42 42H78M37 94H83"
      />
      <path
        class="thread"
        d="M29 55H91M29 81H91M25 68L37 59L49 68L60 59L71 68L83 59L95 68L83 77L71 68L60 77L49 68L37 77Z"
      />
      <path class="gilt" d="M31 68l6-4 6 4-6 4Zm23 0 6-4 6 4-6 4Zm23 0 6-4 6 4-6 4Z" />
    </g>
    <g v-else-if="theme === 'orkid'">
      <path d="M45 38C29 7 91 7 75 38M40 69C16 93 43 103 53 84M80 69C104 93 77 103 67 84" />
      <path
        d="M57 58C40 19 6 27 14 50C21 73 37 73 49 65M63 58C80 19 114 27 106 50C99 73 83 73 71 65"
      />
      <path
        class="thread"
        d="M60 29V48M25 43Q42 45 50 58M95 43Q78 45 70 58M59 62C39 49 37 67 52 73C43 90 60 105 68 88Q72 83 68 73C83 67 81 49 61 62"
      />
      <path class="gilt" d="M60 66Q48 52 60 51Q72 52 60 66ZM60 71Q51 85 60 88Q69 85 60 71Z" />
    </g>
    <g v-else-if="theme === 'kenanga'">
      <g v-for="i in 6" :key="i" :transform="`rotate(${i * 60} 60 60)`">
        <path d="M57 51C33 34 65 24 55 10C77 25 57 33 63 51" />
        <path class="thread" d="M56 44Q51 38 60 26" />
      </g>
      <circle cx="60" cy="60" r="10" />
      <circle class="gilt" cx="60" cy="60" r="4.5" />
    </g>
    <g v-else-if="theme === 'timah'">
      <ellipse cx="60" cy="34" rx="35" ry="7" />
      <path
        d="M25 34C27 66 46 72 55 74V87L38 94Q60 103 82 94L65 87V74C74 72 93 66 95 34ZM55 74H65M55 87H65"
      />
      <path
        class="thread"
        d="M33 45Q37 60 48 65M43 48L48 59M83 45Q80 59 69 65M71 48L68 59M60 48V64M85 11Q85 21 76 21Q85 21 85 31Q85 21 94 21Q85 21 85 11Z"
      />
    </g>
    <g v-else-if="theme === 'bakau'">
      <path
        d="M56 39V56C56 77 28 64 23 91M64 39V56C64 77 92 64 97 91M60 66C59 78 40 75 37 95M60 66C61 78 80 75 83 95M60 71V95"
      />
      <path d="M57 54Q47 41 37 41M63 54Q73 41 83 41M39 72Q29 74 19 68M81 72Q91 74 101 68" />
      <path
        class="gilt"
        d="M60 47Q38 30 60 11Q82 30 60 47ZM48 45Q23 45 17 23Q41 23 48 45ZM72 45Q97 45 103 23Q79 23 72 45ZM42 49Q27 65 12 50Q24 39 42 49ZM78 49Q93 65 108 50Q96 39 78 49Z"
      />
      <path class="thread" d="M12 91H29M91 91H108M30 96H46M74 96H90M45 102H75" />
    </g>
    <g v-else-if="theme === 'tekat'">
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
    <g v-else-if="theme === 'nyonya'">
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
    <g v-else-if="theme === 'cengal'">
      <path
        d="M15 22H105V98H15ZM21 40Q33 40 33 28H87Q87 40 99 40V80Q87 80 87 92H33Q33 80 21 80Z"
      />
      <g v-for="side in [1, -1]" :key="side" :transform="`translate(60 0) scale(${side} 1)`">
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
    <g v-else-if="theme === 'pua'">
      <path
        d="M17 16H103V22H17ZM17 86H103V92H17ZM29 22V86M91 22V86M29 45H91M29 79H91M36 45V79M84 45V79"
      />
      <path class="thread" d="M29 39H91M40 51H80M40 74H80" />
      <path v-for="i in 8" :key="i" :d="`M${24 + i * 8} 22v6m0 11v6m0 47v10`" />
      <path class="gilt" d="M40 56L50 63L60 56L70 63L80 56V64L70 71L60 64L50 71L40 64Z" />
      <path d="M12 33L28 28H92L108 33L92 38H28Z" />
      <path class="thread" d="M43 33H77" />
    </g>
    <g v-else-if="theme === 'lepa'">
      <path
        d="M11 65Q53 80 109 59Q99 79 85 85H33Q20 82 11 65ZM32 70V53M79 67V53M27 53L39 43H73L85 53ZM60 43V12M24 68V28M96 63V25"
      />
      <path class="gilt" d="M60 13L88 21L60 30ZM24 28L42 34L24 40ZM96 25L78 31L96 37Z" />
      <path
        class="thread"
        d="M24 41L60 32L96 41M22 74Q58 88 98 69M16 92H35M44 92H77M85 92H106M30 100H56M64 100H92"
      />
      <path v-for="i in 4" :key="i" :d="`M${30 + i * 10} 54v10l-7-10`" class="gilt" />
    </g>
    <g v-else-if="theme === 'sayong'">
      <path
        d="M51 20Q60 6 69 20M49 20H71V25H49ZM54 25C54 31 44 33 46 41Q47 46 52 49V55C24 61 21 89 44 98V103H76V98C99 89 96 61 68 55V49Q73 46 74 41C76 33 66 31 66 25M52 49H68M52 55H68M44 98H76"
      />
      <path
        class="thread"
        d="M46 39Q60 45 74 39M36 66Q60 75 84 66M31 82Q60 94 89 82M52 61Q60 64 68 61"
      />
      <g v-for="i in 5" :key="i" :transform="`translate(${24 + i * 12} ${79 - (i - 3) ** 2})`">
        <path class="gilt" d="M0-6L4 0L0 6L-4 0Z" />
      </g>
      <path class="thread" d="M28 28Q17 43 28 43Q39 43 28 28ZM91 37Q81 51 91 51Q101 51 91 37Z" />
    </g>
    <g v-else-if="theme === 'bendang'">
      <circle class="gilt" cx="35" cy="31" r="12" />
      <path d="M55 24Q62 23 66 29Q69 22 77 21M80 33Q84 32 87 36Q90 31 95 31" />
      <path d="M13 56H107M67 49L77 40H90L99 49ZM72 49V56M94 49V56M82 49V56" />
      <path class="thread" d="M11 48H26M19 43H42M46 49H60M13 63H107M14 74H106M20 92H100" />
      <path d="M41 56L12 72M49 56L14 90M66 56L93 99M75 56L107 86M85 56L107 67" />
      <path class="gilt" d="M56 56L40 103H48L59 56ZM63 56L70 103H76L65 56Z" />
    </g>
    <g v-else-if="theme === 'cengkih'">
      <g v-for="angle in [-38, 0, 38]" :key="angle" :transform="`rotate(${angle} 60 77)`">
        <path class="gilt" d="M50 28C44 6 76 6 70 28L60 34Z" />
        <path d="M49 36L45 25L55 29L60 23L65 29L75 25L71 36L66 40L63 63H57L54 40Z" />
        <path class="thread" d="M55 34Q60 38 65 34M60 43V54" />
      </g>
      <path d="M17 69Q60 73 103 69Q98 94 75 98H45Q22 94 17 69ZM43 98V104H77V98" />
      <path
        class="thread"
        d="M20 77Q60 81 100 77M28 88Q60 93 92 88M36 84L42 88L48 84L54 88L60 84L66 88L72 84L78 88L84 84"
      />
    </g>
    <g v-else-if="theme === 'mahsuri'">
      <path class="gilt" d="M37 14A15 15 0 1 0 51 34A15 15 0 0 1 37 14Z" />
      <path d="M61 17V27M56 22H66M82 23V29M79 26H85" />
      <path
        d="M10 68H110M17 68Q23 51 34 54C45 57 43 38 55 41C63 43 66 30 74 35C88 43 79 62 103 68"
      />
      <path
        class="thread"
        d="M38 68Q43 55 54 55T71 49Q73 60 83 63M15 75H47M55 75H101M23 82H72M80 82H94M42 89H78M54 96H68"
      />
      <path class="gilt" d="M61 68Q72 58 88 68ZM20 68Q31 60 39 68ZM45 101H63L57 104H48Z" />
    </g>
    <g v-else-if="theme === 'serambi'">
      <path d="M11 44Q31 42 60 13Q89 42 109 44L104 51H16ZM60 13V8M10 39L16 47M110 39L104 47" />
      <path class="thread" d="M30 42Q46 35 60 22Q74 35 90 42ZM54 42L60 33L66 42" />
      <path
        d="M22 51V95M98 51V95M36 51V83M84 51V83M47 83V57H73V83M60 57V83M17 83H103M18 67H43V83M77 83V67H102"
      />
      <path
        class="thread"
        d="M28 68V83M32 68V83M88 68V83M92 68V83M22 89H39M81 89H98M55 70V74M65 70V74"
      />
      <path d="M45 83L33 104H87L75 83M41 90H79M37 97H83" />
      <path class="gilt" d="M39 51H47L39 59ZM81 51H73L81 59ZM60 25L63 29L60 32L57 29Z" />
    </g>
    <g v-else-if="theme === 'selat'">
      <circle cx="60" cy="24" r="12" />
      <circle class="thread" cx="60" cy="24" r="6" />
      <path
        d="M56 35V84Q34 81 27 67L35 64L16 52L15 75L22 71Q33 91 52 96L60 105L68 96Q87 91 98 71L105 75L104 52L85 64L93 67Q86 81 64 84V35"
      />
      <path class="gilt" d="M33 41H87V48H33ZM60 87L65 91L60 98L55 91Z" />
      <path
        class="thread"
        d="M33 42C19 29 32 19 40 26C48 33 32 50 51 55S81 67 70 77M90 16V30M83 23H97M76 31H82M79 28V34"
      />
    </g>
    <g v-else-if="theme === 'gunung'">
      <path class="gilt" d="M61 25A17 17 0 0 1 89 44L82 36L74 41Z" />
      <path d="M11 73L30 46L37 51L51 21L65 43L70 40L84 62M29 68L41 57L51 21M76 52L86 45L108 73" />
      <path
        class="thread"
        d="M22 37H40M13 31H30M46 65H71M33 73H90M50 81H107M68 89H94M75 8V13M94 14L89 19M103 30H97"
      />
      <path
        class="gilt"
        d="M24 69L33 83H29L37 96H11L19 83H15ZM44 78L51 88H48L54 98H34L40 88H37Z"
      />
      <path d="M24 96V103M44 98V103M16 103H62" />
    </g>
    <g v-else-if="theme === 'mutiara'">
      <path
        d="M23 77Q7 64 15 50Q11 36 27 33Q31 20 46 24Q60 11 74 24Q89 20 93 33Q109 36 105 50Q113 64 97 77"
      />
      <path
        class="thread"
        d="M16 51L37 69M27 33L41 60M46 24L52 47M74 24L68 47M93 33L79 60M104 51L83 69"
      />
      <circle class="gilt" cx="60" cy="69" r="17" />
      <path
        d="M50 68Q51 61 58 59M18 76Q60 99 102 76Q87 101 60 101T18 76ZM60 28Q60 36 52 36Q60 36 60 44Q60 36 68 36Q60 36 60 28Z"
      />
    </g>
    <g v-else-if="theme === 'gambir'">
      <path d="M22 103Q46 89 68 47M48 78Q39 70 37 59M55 70Q63 67 71 68" />
      <path
        d="M40 69C12 65 21 38 12 30C43 32 52 53 40 69ZM52 78C67 59 95 65 103 89C86 84 71 103 52 78Z"
      />
      <path
        class="thread"
        d="M21 40L40 67M25 47L33 49M25 55L35 58L37 50M55 78Q74 74 93 84M66 78L74 84M76 78L81 73"
      />
      <g v-for="i in 12" :key="i" :transform="`rotate(${i * 30} 77 32)`">
        <path d="M77 21V13" />
        <circle class="gilt" cx="77" cy="11" r="2.5" />
      </g>
      <circle cx="77" cy="32" r="11" />
      <circle class="gilt" cx="77" cy="32" r="6" />
      <path class="gilt" d="M36 92Q59 88 66 104Q46 106 36 92Z" />
    </g>
    <g v-else-if="theme === 'belian'">
      <path
        d="M62 51Q51 56 44 48C31 55 16 45 24 33Q24 21 42 24Q48 12 61 19Q74 5 87 21Q103 18 102 31Q116 41 101 48Q91 55 82 49"
      />
      <path
        d="M36 37Q70 39 64 78Q63 91 56 101M98 37Q73 46 75 70Q75 89 90 101M55 30Q65 34 69 49Q73 31 84 29M68 82L67 101M76 87L79 101M48 101H104"
      />
      <path
        class="gilt"
        d="M28 35Q29 24 45 29Q39 35 28 35ZM60 25Q70 13 80 24Q73 21 60 25ZM82 40Q90 23 100 34Q91 33 82 40Z"
      />
      <path
        class="thread"
        d="M13 76L25 61H42L55 76ZM18 77V99M50 77V99M17 91H51M27 91V81H40V91M35 50V57M95 52V67Q99 75 103 67V55"
      />
    </g>
    <g v-else-if="theme === 'ketupat'">
      <path d="M60 18Q38 14 32 22Q44 25 60 18Q75 3 86 14Q79 26 60 18Z" />
      <path d="M60 18L96 54L60 90L24 54Z" />
      <path class="thread" d="M36 42L72 78M48 30L84 66M36 66L72 30M48 78L84 42" />
      <path
        class="gilt"
        d="M60 22L70 32L60 42L50 32ZM38 44L48 54L38 64L28 54ZM60 44L70 54L60 64L50 54ZM82 44L92 54L82 64L72 54ZM60 66L70 76L60 86L50 76Z"
      />
      <path d="M54 84Q52 96 36 99L46 105L60 90Q63 99 75 107L85 99Q72 97 66 84" />
    </g>
    <g v-else-if="theme === 'bayu'">
      <circle class="gilt" cx="39" cy="35" r="14" />
      <path class="thread" d="M39 9V15M21 17L26 22M13 35H20M58 17L53 22M57 35H64M20 52L26 47" />
      <path
        d="M28 59H80C113 59 108 21 87 26C73 30 78 46 89 42M12 67H90C104 67 109 60 109 54M31 75H67C91 75 89 104 73 104C63 104 60 92 70 90"
      />
      <path
        class="gilt"
        d="M11 91Q24 73 47 86Q37 85 34 92Q48 98 57 90Q47 106 30 97Q19 91 11 91ZM87 79Q99 81 107 72Q102 86 87 79Z"
      />
    </g>
    <g v-else-if="theme === 'telang'">
      <path d="M14 91Q17 33 62 31C84 30 80 9 66 15Q58 18 65 24M21 60Q5 46 18 20Q37 35 21 60Z" />
      <path class="thread" d="M18 31Q22 42 21 60M15 81Q27 65 38 62" />
      <path
        d="M59 38C85 21 111 41 101 57C114 72 101 90 87 87C83 106 59 107 51 94C29 100 19 80 34 65Q32 50 59 38Z"
      />
      <path
        class="thread"
        d="M38 68Q43 62 48 61M44 85Q49 73 56 68M55 90L60 75M71 96Q70 80 65 70M84 82L71 66M96 71L78 62M97 56L81 55M88 43L74 48"
      />
      <path class="gilt" d="M59 40Q69 42 77 55Q63 53 62 68Q58 56 45 58Q46 47 59 40Z" />
      <path d="M55 33Q46 22 34 27Q42 38 55 33Z" />
    </g>
    <g v-else-if="theme === 'senja'">
      <path class="gilt" d="M37 60a23 23 0 0 1 46 0Z" />
      <path d="M14 39q7-2 13 5q3-8 10-9M38 23q8-1 12 5q3-8 11-10M13 65H107" />
      <path
        d="M13 53Q27 51 40 65M76 65Q86 51 108 47M92 55Q96 43 92 31M76 35Q83 25 92 31Q96 19 105 21M80 45Q80 35 92 31Q104 29 107 39M85 22Q91 24 92 31"
      />
      <path class="thread" d="M39 71H81M50 77H75M42 83H67M56 89H78M49 95H67M56 101H62" />
      <path d="M14 75H29M25 81H34M85 78H104M90 85H97M24 92H40" />
    </g>
    <g v-else-if="theme === 'kelip'">
      <g transform="rotate(28 56 48)">
        <path d="M50 40C45 24 67 24 62 40M53 30Q52 23 45 20M59 30Q60 23 67 20" />
        <path d="M55 40C40 30 14 50 26 59Q41 65 55 40ZM57 40C72 30 98 50 86 59Q71 65 57 40Z" />
        <path d="M48 51L49 57H63L64 51M51 51H61" />
        <path class="gilt" d="M49 60H63Q63 72 56 76Q49 72 49 60Z" />
      </g>
      <path
        class="thread"
        d="M17 98Q52 105 72 79C98 51 110 28 94 26C84 25 84 39 92 36M52 93Q39 82 24 85Q31 94 52 93ZM67 85Q87 74 104 86Q83 94 67 85ZM82 68Q86 52 107 51Q103 63 82 68Z"
      />
      <path
        class="gilt"
        d="M23 51Q24 59 31 60Q24 61 23 69Q22 61 15 60Q22 59 23 51ZM43 11L46 17L43 23L40 17ZM62 70L65 76L62 82L59 76Z"
      />
      <circle class="gilt" cx="87" cy="99" r="2.5" />
      <circle class="gilt" cx="15" cy="35" r="2" />
    </g>
    <g v-else-if="theme === 'sutera'">
      <path d="M17 40C57 51 55 8 101 20L78 82C46 75 50 109 12 93Z" />
      <path
        class="thread"
        d="M16 49C52 61 60 16 97 29M13 85C48 99 48 65 81 72M16 66C42 75 54 52 70 47M82 39Q58 68 29 79"
      />
      <path
        d="M15 94L12 102M22 96L20 106M30 97L29 107M38 96V105M46 93L48 102M54 88L57 97M62 84L64 92M70 82L73 90M78 82L81 89"
      />
      <path
        class="gilt"
        d="M36 58L40 64L32 69L28 63ZM75 33L79 38L73 44L69 39ZM58 70L62 76L56 81L52 75Z"
      />
    </g>
    <g v-else-if="theme === 'kelarai'" transform="rotate(45 60 60)">
      <path d="M26 26H94V94H26Z" />
      <path
        v-for="i in 7"
        :key="i"
        :transform="'translate(' + (i * 8 + 28) + ' 0)'"
        d="M0 27V93"
        class="thread"
      />
      <path
        v-for="i in 7"
        :key="i"
        :transform="'translate(0 ' + (i * 8 + 28) + ')'"
        d="M27 0H93"
        class="thread"
      />
      <g v-for="i in 4" :key="i" :transform="'rotate(' + i * 90 + ' 60 60)'">
        <path class="gilt" d="M28 28H44V36H36V44H28ZM44 44H52V52H44ZM52 28H68V36H52Z" />
      </g>
      <path d="M52 60L60 52L68 60L60 68Z" />
    </g>
    <g v-else-if="theme === 'manggis'">
      <path d="M50 45C58 14 112 21 106 59Q103 85 76 85M67 26L63 13L71 11L74 26" />
      <path
        class="gilt"
        d="M72 26Q57 17 51 35L65 32Q61 43 71 45Q82 43 78 32L94 35Q87 19 72 26Z"
      />
      <circle cx="46" cy="73" r="32" />
      <circle class="thread" cx="46" cy="73" r="26" />
      <path
        v-for="i in 6"
        :key="i"
        :transform="'rotate(' + i * 60 + ' 46 73)'"
        class="gilt"
        d="M46 71C23 47 69 47 46 71Z"
      />
    </g>
    <g v-else-if="theme === 'tanglung'">
      <path
        d="M60 8V18M38 18H82V26H38ZM38 76H82V84H38ZM48 26C3 24 3 78 48 76M72 26C117 24 117 78 72 76M42 26C24 33 24 69 42 76M78 26C96 33 96 69 78 76M54 26Q42 51 54 76M66 26Q78 51 66 76"
      />
      <path
        class="thread"
        d="M21 36Q60 42 99 36M16 51H104M21 66Q60 60 99 66M60 84V105M54 94L51 105M66 94L69 105"
      />
      <path class="gilt" d="M60 40L68 51L60 62L52 51ZM52 94L60 85L68 94Z" />
    </g>
    <g v-else-if="theme === 'teratai'">
      <path
        d="M60 81Q29 54 60 16Q91 54 60 81ZM60 81Q19 79 25 34Q38 36 45 45M60 81Q101 79 95 34Q82 36 75 45"
      />
      <path
        class="thread"
        d="M60 81Q22 91 9 56Q21 54 28 58M60 81Q98 91 111 56Q99 54 92 58M15 94H77M50 101H90"
      />
      <path
        class="gilt"
        d="M60 34Q75 54 60 67Q45 54 60 34ZM33 46L46 69Q33 61 33 46ZM87 46L74 69Q87 61 87 46Z"
      />
      <path d="M29 87H103" />
    </g>
    <g v-else-if="theme === 'karang'">
      <path
        d="M20 99Q36 91 50 87L59 96M48 88V64L38 54V42M48 76L26 67L19 53M26 67L17 71M48 68L61 61V49M48 83L65 76L75 60M70 68L85 66L92 55M66 94Q85 81 105 96M29 103H92"
      />
      <path class="thread" d="M52 31Q71 11 93 29L106 18V41L93 33Q74 49 52 31Z" />
      <path class="gilt" d="M70 22Q80 30 70 40L76 40Q87 30 76 22Z" />
      <circle class="thread" cx="91" cy="76" r="4" />
      <circle class="gilt" cx="63" cy="30" r="2.5" />
      <circle cx="37" cy="28" r="4" />
      <circle cx="23" cy="15" r="2.5" />
    </g>
    <g v-else-if="theme === 'suar'">
      <path
        d="M60 8V15L43 28H77L60 15M49 28V43M71 28V43M40 43H80L76 49H44ZM48 49L40 90M72 49L80 90M14 99L35 86L48 92L67 84L85 91L94 90L107 99M27 105H93"
      />
      <path
        class="gilt"
        d="M47 58L73 51L74 60L45 68ZM43 77L76 68L77 78L42 87ZM44 33L11 26V46L44 38ZM76 33L109 26V46L76 38Z"
      />
      <circle class="gilt" cx="60" cy="35" r="5" />
    </g>
    <g v-else-if="theme === 'enggang'">
      <path
        d="M83 64L84 72L71 84Q41 105 22 91Q23 63 42 55Q37 41 45 33Q54 22 67 29M41 60Q68 59 68 78Q44 95 31 88Q30 73 48 71M21 94L12 106L46 97M49 98L104 77"
      />
      <path
        class="gilt"
        d="M66 35C88 33 101 42 108 67Q96 53 67 49L62 42ZM62 31Q73 19 86 23Q96 24 94 11Q110 28 88 36Z"
      />
      <path class="thread" d="M67 53Q89 59 104 68Q81 66 61 57M30 74L41 85M43 76L53 82" />
      <circle cx="53" cy="42" r="4" />
    </g>
    <g v-else-if="theme === 'embun'">
      <path
        d="M15 104L98 51M27 96Q30 74 42 68M27 96Q92 105 107 41Q84 42 77 50M48 83L63 90M65 72L84 80M81 62L97 65"
      />
      <path d="M57 12C53 30 37 36 37 50A20 20 0 0 0 77 50C77 36 61 30 57 12Z" />
      <path
        class="gilt"
        d="M46 43Q37 61 57 63Q45 59 46 43ZM88 13Q89 23 97 24Q89 25 88 35Q87 25 79 24Q87 23 88 13Z"
      />
      <circle class="thread" cx="24" cy="58" r="6" />
    </g>
    <g v-else-if="theme === 'congkak'" transform="rotate(-24 60 60)">
      <path d="M7 50Q60 6 113 50V61Q105 84 60 84T7 61ZM7 50Q60 82 113 50" />
      <path class="thread" d="M12 63Q60 89 108 63M43 83L39 91H81L77 83" />
      <g v-for="n in 7" :key="n" :transform="'translate(' + (24 + n * 9) + ' 0)'">
        <ellipse cy="40" rx="3.2" ry="2.4" />
        <ellipse class="gilt" cy="56" rx="3.4" ry="2.8" />
      </g>
      <ellipse class="gilt" cx="21" cy="48" rx="7" ry="5" />
      <ellipse class="gilt" cx="99" cy="48" rx="7" ry="5" />
      <circle cx="85" cy="22" r="4" />
      <circle class="gilt" cx="75" cy="14" r="4" />
    </g>
    <g v-else-if="theme === 'kebaya'">
      <path
        d="M44 13 22 24 9 78 23 82 36 47 30 102 60 92 90 102 84 47 97 82 111 78 98 24 76 13Q60 26 44 13Z"
      />
      <path
        class="thread"
        d="M44 13Q46 35 56 43V76L34 96M76 13Q74 35 64 43V76L86 96M33 31 37 35M87 31 83 35"
      />
      <path
        v-for="y in [42, 56, 70]"
        :key="y"
        class="gilt"
        :transform="'translate(60 ' + y + ')'"
        d="M-8 0Q-5-7 0-3Q5-7 8 0L0 7Z"
      />
    </g>
    <g v-else-if="theme === 'tanjak'">
      <path
        d="M15 65 43 13 66 47 102 28 96 69 105 80 94 96H24L13 80Z M15 65 94 96M43 13 50 55 66 47M102 28 45 76M96 69 70 86M36 73 24 96"
      />
      <path
        class="thread"
        d="M26 60 40 35 45 58 26 60 35 71M75 78 95 55 93 66M20 80 27 85M15 69 82 96"
      />
      <path class="gilt" d="m57 65 6 8-9 4-6-8Z" />
    </g>
    <g v-else-if="theme === 'kopi'">
      <ellipse cx="55" cy="47" rx="35" ry="10" />
      <path
        d="M20 47Q21 84 46 88H64Q89 84 90 47M90 54C115 43 111 76 80 77M30 77C-10 86 21 101 56 100S123 86 83 77"
      />
      <path
        class="thread"
        d="M30 68Q49 77 79 68M32 74Q52 83 76 74M38 33C25 23 50 24 39 13M56 32C41 19 69 21 56 9M73 32C61 23 84 24 73 14"
      />
      <ellipse class="gilt" cx="55" cy="49" rx="28" ry="5" />
    </g>
    <g v-else-if="theme === 'lada'">
      <path
        d="M56 39Q55 21 78 10M58 32Q14 12 15 75Q49 84 58 32M56 39Q91 18 106 68Q75 76 56 39M58 32Q82 60 54 102"
      />
      <path
        class="thread"
        d="M58 32 20 69M40 49V35M30 59H44M61 40 100 65M81 53 82 43M90 59 79 62"
      />
      <g
        v-for="i in 5"
        :key="i"
        :transform="'translate(' + (57 + 10 * Math.sin(i * 0.7)) + ' ' + (46 + i * 10) + ')'"
      >
        <circle cx="-5" r="5" />
        <circle class="gilt" cx="5" cy="3" r="5" />
      </g>
    </g>
    <g v-else-if="theme === 'limau'">
      <circle cx="55" cy="64" r="41" />
      <circle cx="55" cy="64" r="36" class="thread" />
      <path
        v-for="n in 9"
        :key="n"
        :transform="'rotate(' + n * 40 + ' 55 64)'"
        d="M55 57 46 35Q55 31 64 35Z"
      />
      <path class="gilt" d="M67 22Q80 5 106 16Q94 38 67 22M100 75Q88 94 100 94T100 75" />
    </g>
    <g v-else-if="theme === 'penyu'" transform="rotate(32 60 60)">
      <path
        d="M50 30C45 2 75 2 70 30M34 41Q8 36 10 71Q23 55 32 58M86 41Q112 36 110 71Q97 55 88 58M39 82Q18 103 44 100L48 90M81 82Q102 103 76 100L72 90"
      />
      <ellipse cx="60" cy="60" rx="28" ry="35" />
      <path
        class="thread"
        d="M60 36 78 47 78 72 60 85 42 72 42 47ZM60 36V25M42 47 34 44M78 47 86 44M42 72 36 77M78 72 84 77M60 85V95"
      />
      <path class="gilt" d="M60 46 72 55 68 69 60 75 52 69 48 55Z" />
    </g>
    <g v-else-if="theme === 'buluh'">
      <path
        d="M26 104 40 12M37 104 51 12M24 82 43 85M30 45 48 48M53 103 76 19M65 103 88 19M56 72 76 77M66 37 87 42"
      />
      <path
        class="thread"
        d="M25 78 44 81M31 41 49 44M57 68 77 73M67 33 88 38M71 75Q76 52 101 44"
      />
      <path
        class="gilt"
        d="M82 56Q109 53 109 76Q105 62 82 56M81 57Q105 66 94 96Q95 74 81 57M39 45Q21 19 10 28Q29 31 39 45M39 45Q17 32 9 55Q26 41 39 45"
      />
    </g>
    <g v-else-if="theme === 'pelita'">
      <path d="M33 66H87Q109 79 82 97H38Q11 79 33 66ZM42 66 49 58H71L78 66M60 57V47M37 102H83" />
      <path
        class="thread"
        d="M26 74H94M29 87Q60 96 91 87M31 31H19M90 31H102M38 18 31 11M82 18 89 11"
      />
      <path
        class="gilt"
        d="M60 10C46 27 39 43 57 47C55 40 60 38 60 33C64 38 66 42 63 47C89 37 60 24 60 10ZM60 76l8 6-8 6-8-6Z"
      />
    </g>
    <g v-else-if="theme === 'awan'">
      <path
        d="M12 54H50C62 54 61 41 50 41C48 20 24 21 23 40C11 37 6 50 12 54ZM58 91H101C118 90 111 70 99 74C94 55 70 57 70 76C56 72 49 84 58 91Z"
      />
      <path class="thread" d="M16 63H43M25 70H39M79 98H100M79 53Q66 83 47 74T24 94" />
      <path d="M86 12 102 32 79 53 65 22ZM86 12 79 53M65 22 102 32" />
      <path class="gilt" d="M86 12 102 32 83 27 79 53 65 22 83 27Z" />
    </g>
    <g v-else-if="theme === 'pasir'">
      <path
        d="M20 76Q11 59 29 51Q27 35 48 34Q63 20 79 34L101 85Q81 79 68 85Q62 100 47 91Q32 96 20 76ZM29 51Q54 43 68 85M48 34Q69 34 83 80M79 34Q94 26 101 30L90 50"
      />
      <path
        class="thread"
        d="M24 74C15 53 54 51 55 74C57 94 28 89 32 73C34 65 46 67 45 76M45 48Q50 43 60 44M53 55Q63 52 68 54M63 71Q67 67 74 67M67 37Q77 37 82 41"
      />
      <path d="M12 27Q23 16 34 23T57 18M11 17Q19 9 31 14M56 103Q65 98 73 102T103 98" />
      <circle class="gilt" cx="17" cy="91" r="4" />
      <circle class="gilt" cx="106" cy="58" r="3" />
    </g>
    <g v-else-if="theme === 'durian'">
      <path d="M50 29Q49 20 36 14L44 9Q56 12 60 29M54 27Q72 6 100 22Q86 46 60 29M61 29 89 23" />
      <path
        d="M55 27 65 35 74 30 78 39 90 36 90 46 101 45 98 57 107 64 102 72 109 82 97 83 95 97 81 93 77 104 64 98 52 106 43 97 29 100 29 92 16 89 20 78 10 71 18 63 12 52 24 51 22 39 35 41 37 30 47 35Z"
      />
      <path class="thread" d="M55 34Q13 50 30 82Q40 96 60 90Q82 95 93 78Q98 52 55 34Z" />
      <path
        class="gilt"
        d="M56 42C37 47 22 82 48 84Q60 85 56 65Q50 58 56 42ZM61 43C75 44 97 75 80 83Q60 90 64 67Q67 51 61 43Z"
      />
    </g>
  </svg>
</template>

<style scoped>
.thread {
  stroke: var(--thread);
}
.gilt {
  stroke: none;
  fill: var(--thread);
}
</style>
