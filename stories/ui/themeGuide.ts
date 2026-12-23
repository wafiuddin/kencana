import type { CollectionName, ThemeName } from '../../composables/generated/tokens'
import type { IconName } from '../../utils/icons'

export const collectionGuide: Record<
  CollectionName,
  { name: string; title: string; introduction: string; icon: IconName }
> = {
  warisan: {
    name: 'Warisan',
    title: 'Textile traditions',
    introduction:
      'Follow threads through a loom or trace a strip of pandan through a mat. Each palette begins with a way of weaving, stitching or dyeing.',
    icon: 'songket',
  },
  nusantara: {
    name: 'Nusantara',
    title: 'Port to port',
    introduction:
      'Follow the ships into a busy port. Stalls along the quay sell spices, fruit and painted porcelain under a row of paper lanterns.',
    icon: 'compass',
  },
  alam: {
    name: 'Alam',
    title: 'Fields and gardens',
    introduction:
      'Look across the rice fields, then closer at a single grain, the seeds of a fruit and the changing colors of a petal.',
    icon: 'padi',
  },
  pesisir: {
    name: 'Pesisir',
    title: 'Life by the sea',
    introduction:
      'Look past the reef to the boats on the horizon. As the last sail slips out of sight, a lighthouse shines across the bay.',
    icon: 'perahu',
  },
  rimba: {
    name: 'Rimba',
    title: 'Forests from ridge to root',
    introduction:
      'Walk from a misty mountain forest to a stand of mangroves. As the light fades on the canopy and roots, tiny lights appear between the ferns.',
    icon: 'cloud',
  },
  pusaka: {
    name: 'Pusaka',
    title: 'The family home',
    introduction:
      'Climb the steps of a house passed down through the family. Its colors live on in a string of pearls, the kitchen pots and a well-loved game.',
    icon: 'home',
  },
}

export const themeGuide: Record<ThemeName, { name: string; inspiration: string }> = {
  zamrud: {
    name: 'Zamrud',
    inspiration:
      'Gold threads in emerald songket inspire the accents. Ivory picks out the fine lines of a wau bulan.',
  },
  samudera: {
    name: 'Samudera',
    inspiration:
      'From the deck of a fishing boat, the sea shifts from deep blue to turquoise at the edge of the sand.',
  },
  delima: {
    name: 'Delima',
    inspiration:
      'A split pomegranate reveals ruby seeds inside a burgundy rind. The pale membrane between them catches the light.',
  },
  nila: {
    name: 'Nila',
    inspiration:
      'Indigo dye pools around the wax lines of batik. Lavender and silver trace the lighter parts of the pattern.',
  },
  padi: {
    name: 'Padi',
    inspiration:
      'Olive green comes from the rice stalks. Gold marks the heads of grain as the fields ripen.',
  },
  tanah: {
    name: 'Tanah',
    inspiration:
      'A terracotta pot still warms the family table. Pale beige recalls the clay dust on the potter’s wheel.',
  },
  orkid: {
    name: 'Orkid',
    inspiration:
      'An orchid’s magenta petals fade to pink at the edges. Deep plum draws the eye to the center.',
  },
  kenanga: {
    name: 'Kenanga',
    inspiration:
      'Yellow kenanga blossoms inspire honey and saffron tones, with a touch of green from the leaves.',
  },
  timah: {
    name: 'Timah',
    inspiration:
      'Light on a pewter cup turns from cool silver at the rim to graphite in the grooves of the metalwork.',
  },
  bakau: {
    name: 'Bakau',
    inspiration:
      'Teal water glints like sea glass beneath the mangroves. Copper picks out the roots at low tide.',
  },
  tekat: {
    name: 'Tekat',
    inspiration:
      'In tekat embroidery, gold thread lifts the petals of a flower above a bed of violet velvet.',
  },
  nyonya: {
    name: 'Nyonya',
    inspiration:
      'At a harbor stall, a rose-pink peony opens on a milky porcelain plate. Jade leaves curl around the rim.',
  },
  cengal: {
    name: 'Cengal',
    inspiration:
      'In a carved screen, the honey-colored grain of cengal winds between dark brown leaves cut into the timber.',
  },
  pua: {
    name: 'Pua',
    inspiration:
      'On the loom, bands of brick red run through a length of pua kumbu. Indigo and ivory frame the weave.',
  },
  lepa: {
    name: 'Lepa',
    inspiration:
      'Red and yellow pennants flutter above a lepa at the regatta. The hull cuts through cobalt blue water.',
  },
  ketupat: {
    name: 'Ketupat',
    inspiration:
      'Green and yellow strips of young coconut leaf cross over one another. A cut through the woven pouch reveals the ivory rice inside.',
  },
  sayong: {
    name: 'Sayong',
    inspiration:
      'The round belly of a labu sayong water jar fades from warm black to smoky gray, with a hint of copper.',
  },
  bendang: {
    name: 'Bendang',
    inspiration:
      'Narrow banks divide flooded rice fields into strips of fresh green and straw gold. Pale sky fills the spaces between seedlings.',
  },
  cengkih: {
    name: 'Cengkih',
    inspiration:
      'A spice seller tips a scoop of brown cloves onto a scale. Faded red shutters frame the stall.',
  },
  mahsuri: {
    name: 'Mahsuri',
    inspiration:
      'An island legend lends this palette its name. A pearl-white crescent casts a path of light across still turquoise water.',
  },
  serambi: {
    name: 'Serambi',
    inspiration:
      'Generations of bare feet have polished the teak steps. Afternoon light turns the shaded verandah a warm cream.',
  },
  selat: {
    name: 'Selat',
    inspiration:
      'A trading ship drops anchor after crossing a deep blue strait. The last of the sun glints on the brass fittings.',
  },
  gunung: {
    name: 'Gunung',
    inspiration:
      'At dawn, the nearest mountain ridge is pine green. Each ridge behind it fades a little further into silver-gray mist.',
  },
  mutiara: {
    name: 'Mutiara',
    inspiration:
      'A pearl on a strand of tiny beads holds the colors of its shell. Turn it to see a hint of lilac under the seafoam sheen.',
  },
  gambir: {
    name: 'Gambir',
    inspiration:
      'Follow a river from the deep green leaves of a gambir plot to the amber bundles stacked on the wharf.',
  },
  belian: {
    name: 'Belian',
    inspiration:
      'Beneath the canopy, copper sunlight streaks the dark ironwood posts of a raised house. The shadows deepen to ebony.',
  },
  bayu: {
    name: 'Bayu',
    inspiration:
      'A sea breeze draws long curls of white across a clear blue sky. A golden yellow sun shines through the gaps.',
  },
  telang: {
    name: 'Telang',
    inspiration:
      'Fine veins fan out across the blue petals of a butterfly pea flower. A curl of mint green follows the vine.',
  },
  senja: {
    name: 'Senja',
    inspiration:
      'At sunset, an apricot sun scatters coral light across the water. The headlands turn a dusky plum.',
  },
  kelip: {
    name: 'Kelip',
    inspiration:
      'Fireflies blink between the ferns. Pinpoints of yellow-green light reflect in the deep teal of a forest stream.',
  },
  sutera: {
    name: 'Sutera',
    inspiration:
      'A rose silk scarf catches the light. The ridges of each fold turn pale peach while the hollows deepen to mauve.',
  },
  kelarai: {
    name: 'Kelarai',
    inspiration:
      'Dyed pandan strips form plum diamonds across a mat. Dark green and pale straw alternate along its edges.',
  },
  manggis: {
    name: 'Manggis',
    inspiration:
      'A fruit seller splits a mangosteen at the quay. A green cap crowns the purple rind, with snowy white segments inside.',
  },
  tanglung: {
    name: 'Tanglung',
    inspiration:
      'Paper lanterns sway above the harbor. Their glowing red ribs and gold tassels leave streaks of color in the water.',
  },
  teratai: {
    name: 'Teratai',
    inspiration:
      'A pink lotus rises from a ring of jade leaves. The outer petals shade from raspberry at the tips to blush at the base.',
  },
  karang: {
    name: 'Karang',
    inspiration:
      'Branching coral glows orange under a turquoise sea. Striped fish slip in and out of the shade of the reef.',
  },
  suar: {
    name: 'Suar',
    inspiration:
      'A lighthouse sweeps a golden arc across the deep blue sky. White spray breaks on the rocks below.',
  },
  enggang: {
    name: 'Enggang',
    inspiration:
      'A hornbill turns in the canopy. Its curved orange bill stands out against ink-black feathers and an ivory tail band.',
  },
  embun: {
    name: 'Embun',
    inspiration:
      'Morning dew gathers along the veins of a green leaf. Each little bead holds a patch of pale blue sky.',
  },
  congkak: {
    name: 'Congkak',
    inspiration:
      'Turquoise glass marbles roll into the hollows of a congkak board. Years of play have polished the mahogany rim.',
  },
  kebaya: {
    name: 'Kebaya',
    inspiration:
      'Pink petals run along the lace edges of an ivory kebaya. Three gold brooches catch the light against the turquoise silk.',
  },
  tanjak: {
    name: 'Tanjak',
    inspiration:
      'A length of maroon brocade folds into a peaked headcloth. Antique gold threads follow the creases up to the crown.',
  },
  kopi: {
    name: 'Kopi',
    inspiration:
      'A swirl of cream slips into dark coffee. A pale green saucer sits beneath the cup at a stall on the quay.',
  },
  lada: {
    name: 'Lada',
    inspiration:
      'Green peppercorns ripen to red on a climbing vine. At the spice stall, a scoop holds the dark dried berries.',
  },
  limau: {
    name: 'Limau',
    inspiration:
      'A slice of lime catches the sun. Yellow-green pulp shines through the fine white spokes inside its glossy rind.',
  },
  penyu: {
    name: 'Penyu',
    inspiration:
      'A sea turtle glides through clear blue water. Olive and gold trace the pattern on its shell as it passes over the seagrass.',
  },
  buluh: {
    name: 'Buluh',
    inspiration:
      'Jade stems rise through a grove of bamboo. Shafts of sunlight turn the tips of the narrow leaves pale gold.',
  },
  pelita: {
    name: 'Pelita',
    inspiration:
      'A brass oil lamp lights the windowsill. A small amber flame glows against the violet shadows of the room.',
  },
  awan: {
    name: 'Awan',
    inspiration:
      'High above the hills, white clouds drift across a cornflower sky. The last light of day turns their edges peach.',
  },
  pasir: {
    name: 'Pasir',
    inspiration:
      'A conch shell rests on warm sand. A curl of sea foam leaves a thin green band where the waves meet the beach.',
  },
  durian: {
    name: 'Durian',
    inspiration:
      'An open durian shows the soft golden flesh inside its spiky green husk. Leaves cast shifting shadows on the orchard floor.',
  },
}
