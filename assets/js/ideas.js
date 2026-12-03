// Custom builds that exist only as ideas so far: one-of-one builds of our own, not sets. Add an idea by adding an
// entry here and putting its picture in assets/img/builds as `key`.jpg (1600 wide) and `key`.small.jpg (800 wide).
// Two things an idea may also have:
//   design  the name of this design, when one idea has more than one (two entries with the same `name`)
//   bricks  a second picture, `key`-bricks.jpg and `key`-bricks.small.jpg: the same idea shown as real bricks.
//           `bricks.alt` describes it. The page says under it that it is made with an image tool, not a photo.
// The builds we are already buying parts for come from the catalog's "Wishlist Parts & MOCs" tab instead.
export const IDEAS = [
  {
    key: 'brocky-top', name: 'Brocky Top', stage: 'Idea',
    blurb: 'Neyland Stadium, brick by brick, in orange and white, with BROCKY TOP in big blocks across the second upper deck.',
    points: ['Orange and white, in big blocky bricks', 'The whole stadium on the river, checkerboard end zones and all', 'BROCKY TOP spelled out on the second upper deck'],
    alt: 'Concept picture, built from bricks: a huge football stadium on a riverbank, packed with fans in orange and white, with orange-and-white checkerboard end zones and BROCKY TOP in giant block letters across the upper deck',
  },
  // Water Through Fire (2026-12-03): Will's idea, based on the Tao Te Ching. He chose both designs, each shown as the
  // concept picture and as real bricks. The prompts are in art/tao-build-prompts.txt.
  {
    key: 'water-through-fire-garden', name: 'Water Through Fire', design: 'The garden', stage: 'Idea',
    blurb: 'A build based on the Tao Te Ching: water runs into a fire and comes out the other side still water, with light on one side and dark on the other. This design is a round garden, laid out like a yin-yang.',
    points: ['A stream falls from a white rock, runs into the fire at the center and flows on', 'The light half: blossom, raked sand and a golden lantern', 'The dark half: pines, stepping stones and a pool that holds the moon', 'A medium build, about 1,000 to 1,500 pieces'],
    alt: 'Concept picture, built from bricks: a round garden on a black base, laid out like a yin-yang symbol. On the light half a pink blossom tree, a golden lantern and raked sand with one black boulder; on the dark half two pines, stepping stones and a glowing white lantern. A blue stream falls from a white rock, runs into a fire at the center, comes out the other side and ends in a pool that reflects the moon',
    bricks: { alt: 'The same garden shown as a model of real glossy bricks in a photo studio, lit warm on the left and dark on the right: the blossom tree and golden lantern on pale sand, the fire of clear orange flame pieces at the center with the blue stream running through it, and the pines, white lantern and round pool on the dark half' },
  },
  {
    key: 'water-through-fire-moon-gate', name: 'Water Through Fire', design: 'The moon gate', stage: 'Idea',
    blurb: 'The same idea standing up: a round garden gate, half white and half black, with the fire burning in the middle of the ring and the stream running through it.',
    points: ['An upright ring like the round doorway of a Chinese garden, its two halves meeting in a yin-yang curve', 'A waterfall on the light side feeds the stream', 'On the dark side the water comes to rest in a pool that holds the moon', 'A medium build, about 1,000 to 1,500 pieces'],
    alt: 'Concept picture, built from bricks: an upright round moon gate on a long black base, its left half white and cream with gold clouds and its right half black and dark blue with silver clouds. A tall fire burns in the middle of the ring. On the left a waterfall, a pink blossom tree and a golden lantern; on the right dark rocks, two pines and a pool that reflects the full moon in a starry sky',
    bricks: { alt: 'The same moon gate shown as a model of real glossy bricks in a photo studio, lit warm on the left and dark on the right: the white and gold half of the ring, the black and blue half, the fire of clear orange flame pieces in the middle, the waterfall and blossom tree on the left, and the pines and moonlit pool on the right' },
  },
];
