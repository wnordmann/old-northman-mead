/**
 * Five Profiles ("The Five Expressions") Data
 * -------------------------------------------
 * Single source of truth used by both the Five Profiles overview (`/profiles`)
 * and each individual expression detail page (`/profile/:flavor`).
 */

export const flavorData = {
  'oak-n-orange': {
    id: 'oak-n-orange',
    title: 'Oak-N-Orange',
    subtitle: 'Welcomes.',
    bottleImg: `${import.meta.env.BASE_URL}assets/bottles/Image of OakNOrange Bottle.png`,
    description:
      'A welcoming expression where bright citrus zest meets the sturdy, rounded depth of white oak aging.',
    color: '#d27c2f',
    abv: '14.0%',
    sweetness: 'Semi-Dry',
    barrel: 'Heavy Toasted White Oak',
    sensory: { sweetness: 65, oak: 100, botanical: 70, spice: 75 },
    notes: ['Blood Orange Zest', 'Vanilla Oak', 'Raw Blossom Honey', 'Caramel'],
    pairings: ['Smoked Salmon', 'Hard Alpine Cheeses', 'Tarte Tatin'],
  },
  odrerir: {
    id: 'odrerir',
    title: 'Óðrerir',
    subtitle: 'Inspires.',
    bottleImg: `${import.meta.env.BASE_URL}assets/bottles/Image of Odrerir Bottle.png`,
    description:
      'The legendary draught of poetry and wisdom. A masterful, unadulterated classic mead of raw honey and pure Meadowsweet.',
    color: '#c69f69',
    abv: '16.0%',
    sweetness: 'Classic Traditional',
    barrel: 'Heritage Oak Casks',
    sensory: { sweetness: 85, oak: 70, botanical: 95, spice: 60 },
    notes: ['Pure Raw Honey', 'Meadowsweet Nectar', 'Golden Amber', 'Elderflower'],
    pairings: ['Feast Roasts', 'Smoked Meats', 'Hall Celebrations'],
  },
  herbal: {
    id: 'herbal',
    title: 'Herbal',
    subtitle: 'Restores.',
    bottleImg: `${import.meta.env.BASE_URL}assets/bottles/Image of Herbal Bottle.png`,
    description:
      'A restorative infusion of earth and meadow. Grounding, pure, and deeply connected to ancient botanical traditions.',
    color: '#5c6c4c',
    abv: '13.8%',
    sweetness: 'Off-Dry',
    barrel: 'Neutral Slavonian Oak',
    sensory: { sweetness: 45, oak: 50, botanical: 100, spice: 40 },
    notes: ['Meadowsweet', 'Wild Sage', 'Pine Resin', 'Goldenrod Honey'],
    pairings: ['Wild Game', 'Herb Crust Goat Cheese', 'Roasted Root Vegetables'],
  },
  'apple-spiced': {
    id: 'apple-spiced',
    title: 'Apple-Spiced',
    subtitle: 'Illuminates.',
    bottleImg: `${import.meta.env.BASE_URL}assets/bottles/Image of AppleSpiced Bottle.png`,
    description:
      'A warm, inviting blend that illuminates the spirit. Crisp orchard apples meld with traditional cinnamon, clove, and Meadowsweet.',
    color: '#b95133',
    abv: '14.5%',
    sweetness: 'Semi-Sweet',
    barrel: 'Toasted French Oak',
    sensory: { sweetness: 75, oak: 65, botanical: 80, spice: 95 },
    notes: ['Crisp Apple', 'Cinnamon Bark', 'Wild Honey', 'Meadowsweet Bloom'],
    pairings: ['Roasted Pork', 'Aged Cheddar', 'Spiced Honey Cakes'],
  },
  'holiday-spiced': {
    id: 'holiday-spiced',
    title: 'Holiday-Spiced',
    subtitle: 'Reflects.',
    bottleImg: `${import.meta.env.BASE_URL}assets/bottles/Image of Holiday-Spiced Bottle.png`,
    description:
      'A festive reflection of the winter solstice. Rich, complex, and crafted for sacred moments of shared joy.',
    color: '#8b2b2d',
    abv: '15.2%',
    sweetness: 'Sweet Reserve',
    barrel: 'Charred American Oak',
    sensory: { sweetness: 90, oak: 85, botanical: 75, spice: 100 },
    notes: ['Star Anise', 'Orange Peel', 'Dark Forest Honey', 'Nutmeg'],
    pairings: ['Venison Stew', 'Dark Chocolate', 'Solstice Feasts'],
  },
};

export const flavorOrder = [
  'oak-n-orange',
  'odrerir',
  'herbal',
  'apple-spiced',
  'holiday-spiced',
];

export const flavorList = flavorOrder.map((key) => flavorData[key]);
