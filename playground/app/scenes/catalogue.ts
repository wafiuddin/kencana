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
  sutera: {
    description:
      'A pearly highlight travels along the folds of a rose silk scarf as its tassels sway.',
    load: () => import('./art/Sutera.vue'),
  },
  kelarai: {
    description:
      'A plum strip of pandan slides between green and straw strips at the edge of a woven mat.',
    load: () => import('./art/Kelarai.vue'),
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
  manggis: {
    description: 'A butterfly hovers above a bowl of mangosteens at a fruit stall on the quay.',
    load: () => import('./art/Manggis.vue'),
  },
  tanglung: {
    description:
      'Red paper lanterns sway over the harbor, their gold tassels trailing in the breeze.',
    load: () => import('./art/Tanglung.vue'),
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
  teratai: {
    description: 'Pink lotus petals open above jade pads as ripples spread across the pond.',
    load: () => import('./art/Teratai.vue'),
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
  karang: {
    description:
      'Striped reef fish weave above vermilion coral as bubbles rise toward the surface.',
    load: () => import('./art/Karang.vue'),
  },
  suar: {
    description: 'A lighthouse sweeps a golden beam over the waves beyond a rocky headland.',
    load: () => import('./art/Suar.vue'),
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
  enggang: {
    description: 'A hornbill tips its curved bill from a branch high in the canopy.',
    load: () => import('./art/Enggang.vue'),
  },
  embun: {
    description: 'A bead of dew slides along the ridge of a leaf in the dawn light.',
    load: () => import('./art/Embun.vue'),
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
  congkak: {
    description: 'Glass marbles drop into a hollow on a carved wooden congkak board.',
    load: () => import('./art/Congkak.vue'),
  },
  sayong: {
    description: 'A black water jar turns on a wheel, carrying its copper motifs into view.',
    load: () => import('./art/Sayong.vue'),
  },
  kebaya: {
    description: 'A glint travels down the three gold brooches of an embroidered kebaya.',
    load: () => import('./art/Kebaya.vue'),
  },
  tanjak: {
    description: 'Light slips over the gold brocade on the folded peaks of a maroon tanjak.',
    load: () => import('./art/Tanjak.vue'),
  },
  kopi: {
    description: 'Steam curls above freshly poured coffee in a cup on a pale green saucer.',
    load: () => import('./art/Kopi.vue'),
  },
  lada: {
    description: 'Clusters of peppercorns sway against the broad leaves of a pepper vine.',
    load: () => import('./art/Lada.vue'),
  },
  limau: {
    description: 'A drop of juice gathers at the edge of a freshly cut lime and falls.',
    load: () => import('./art/Limau.vue'),
  },
  penyu: {
    description: 'A green sea turtle sweeps its spotted flippers and glides above the seagrass.',
    load: () => import('./art/Penyu.vue'),
  },
  buluh: {
    description: 'Slender bamboo leaves sway as a single leaf drifts through the mist.',
    load: () => import('./art/Buluh.vue'),
  },
  pelita: {
    description: 'A flame flickers above a brass oil lamp, casting a pool of light on the sill.',
    load: () => import('./art/Pelita.vue'),
  },
  awan: {
    description: 'Clouds drift past a diamond kite above the hills.',
    load: () => import('./art/Awan.vue'),
  },
  pasir: {
    description: 'A line of sea foam runs up the sand toward a conch shell, then recedes.',
    load: () => import('./art/Pasir.vue'),
  },
  durian: {
    description: 'Orchard leaves sway over an open durian with golden flesh.',
    load: () => import('./art/Durian.vue'),
  },
} satisfies Record<IllustratedTheme, { description: string; load: AsyncComponentLoader }>
