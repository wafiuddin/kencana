import type { AsyncComponentLoader } from 'vue'
import type { ThemeName } from '../../../composables/generated/tokens'

// Zamrud uses the original wau and riverside village shared with Storybook.
export type IllustratedTheme = Exclude<ThemeName, 'zamrud'>

export const scenes = {
  tekat: {
    description: 'A needle draws gold thread around the petals of an embroidered flower.',
    load: () => import('./art/Tekat.vue'),
  },
  pua: {
    description:
      'A shuttle passes between the threads of a loom as the weaver packs a row into the cloth.',
    load: () => import('./art/Pua.vue'),
  },
  nila: {
    description: 'A drop of wax falls from a canting as indigo spreads around the batik pattern.',
    load: () => import('./art/Nila.vue'),
  },
  selat: {
    description: 'A sailing ship rocks at anchor, its brass fittings catching the light.',
    load: () => import('./art/Selat.vue'),
  },
  cengkih: {
    description: 'A scoop tips cloves into a brass pan and the scales sway under their weight.',
    load: () => import('./art/Cengkih.vue'),
  },
  gambir: {
    description:
      'A boat slips past the bundles on the wharf as gambir leaves stir on the riverbank.',
    load: () => import('./art/Gambir.vue'),
  },
  nyonya: {
    description: 'A peony opens on a porcelain plate as light moves across the glaze.',
    load: () => import('./art/Nyonya.vue'),
  },
  bendang: {
    description:
      'Rice seedlings sway as the reflection of the sky ripples in the flooded fields.',
    load: () => import('./art/Bendang.vue'),
  },
  padi: {
    description: 'Golden heads of rice bow and sway on their slender stalks.',
    load: () => import('./art/Padi.vue'),
  },
  delima: {
    description: 'A loose seed tumbles away from a split pomegranate as the ruby seeds glisten.',
    load: () => import('./art/Delima.vue'),
  },
  orkid: {
    description: 'Magenta orchids nod on a branching stem as their petals unfurl.',
    load: () => import('./art/Orkid.vue'),
  },
  kenanga: {
    description: 'Pollen drifts past the curling petals of yellow kenanga blossoms.',
    load: () => import('./art/Kenanga.vue'),
  },
  telang: {
    description: 'Blue butterfly pea blossoms nod in turn along a swaying vine.',
    load: () => import('./art/Telang.vue'),
  },
  samudera: {
    description: 'The bow of a fishing boat rises and falls as waves wash up on a sandy shore.',
    load: () => import('./art/Samudera.vue'),
  },
  lepa: {
    description: 'A lepa rides the waves, its red and yellow pennants fluttering above the deck.',
    load: () => import('./art/Lepa.vue'),
  },
  mahsuri: {
    description: 'The reflection of a crescent moon shimmers in the water between two headlands.',
    load: () => import('./art/Mahsuri.vue'),
  },
  bayu: {
    description: 'The wind sweeps long curls of cloud above rolling waves.',
    load: () => import('./art/Bayu.vue'),
  },
  senja: {
    description: 'Terns glide past the setting sun as its reflection shimmers on the sea.',
    load: () => import('./art/Senja.vue'),
  },
  gunung: {
    description: 'Mist rises through layers of mountain ridges above a winding river.',
    load: () => import('./art/Gunung.vue'),
  },
  belian: {
    description: 'Branches sway and specks of light rise around a house on ironwood posts.',
    load: () => import('./art/Belian.vue'),
  },
  cengal: {
    description: 'Leaf shadows and a shaft of light move across a carved wooden screen.',
    load: () => import('./art/Cengal.vue'),
  },
  bakau: {
    description: 'The tide slips between arching mangrove roots.',
    load: () => import('./art/Bakau.vue'),
  },
  kelip: {
    description: 'Fireflies drift above a forest stream, their lights pulsing between the ferns.',
    load: () => import('./art/Kelip.vue'),
  },
  serambi: {
    description: 'A curtain stirs above the polished wooden steps of a verandah.',
    load: () => import('./art/Serambi.vue'),
  },
  mutiara: {
    description: 'Lilac and turquoise light roll across a pearl nestled in an open shell.',
    load: () => import('./art/Mutiara.vue'),
  },
  timah: {
    description: 'A glint travels along the rim and down the fluted sides of a pewter cup.',
    load: () => import('./art/Timah.vue'),
  },
  tanah: {
    description: 'Two wisps of steam curl up from a terracotta pot on a woven mat.',
    load: () => import('./art/Tanah.vue'),
  },
  ketupat: {
    description:
      'Two woven ketupat sway above a serving plate, their palm leaf tails trailing behind.',
    load: () => import('./art/Ketupat.vue'),
  },
  sayong: {
    description: 'A black water jar turns on a wheel, carrying its copper motifs into view.',
    load: () => import('./art/Sayong.vue'),
  },
} satisfies Record<IllustratedTheme, { description: string; load: AsyncComponentLoader }>
