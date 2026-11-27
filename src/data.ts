export type Mood = 'Fresh' | 'Warm' | 'Woody' | 'Floral' | 'Citrus' | 'Sweet' | 'Spicy' | 'Clean';

export type Product = {
  id: string;
  number: string;
  name: string;
  family: 'Amber' | 'Fresh' | 'Woody' | 'Citrus';
  profile: string;
  caption: string;
  description: string;
  price: number;
  notes: [string, string, string];
  moods: Partial<Record<Mood, number>>;
};

export const moods: Mood[] = ['Fresh', 'Warm', 'Woody', 'Floral', 'Citrus', 'Sweet', 'Spicy', 'Clean'];

export const products: Product[] = [
  {
    id: 'golden-hour', number: '01', name: 'Golden Hour', family: 'Amber', profile: 'Warm / Amber / Vanilla',
    caption: 'The warmth of late afternoon.', price: 78,
    description: 'Bright bergamot gives way to a soft amber heart and the warmth of real vanilla. The effect is unhurried and sunlit, like the last light coming through an open window.',
    notes: ['Bergamot, orange blossom', 'Golden amber, jasmine', 'Vanilla bean, soft musk'],
    moods: { Warm: 3, Sweet: 3, Floral: 2, Spicy: 1 },
  },
  {
    id: 'after-rain', number: '02', name: 'After Rain', family: 'Fresh', profile: 'Fresh / Green / Mineral',
    caption: 'Green leaves and rain on stone.', price: 74,
    description: 'Cool, green fig leaves open into the gentle mineral smell of a rain-washed garden. A trace of jasmine and clean musk stays close to the skin.',
    notes: ['Fig leaf, green mandarin', 'Jasmine, rain accord', 'Ambrette, mineral musk'],
    moods: { Fresh: 3, Clean: 2, Floral: 3, Woody: 1 },
  },
  {
    id: 'velvet-woods', number: '03', name: 'Velvet Woods', family: 'Woody', profile: 'Woody / Warm / Smoky',
    caption: 'Soft smoke and polished cedar.', price: 82,
    description: 'Crushed cardamom and dry cedar settle into creamy sandalwood. A touch of resin lends the blend an enveloping, almost smoky warmth.',
    notes: ['Black cardamom, clove', 'Cedarwood, incense', 'Sandalwood, labdanum'],
    moods: { Woody: 3, Warm: 3, Spicy: 3, Sweet: 1 },
  },
  {
    id: 'citrus-theory', number: '04', name: 'Citrus Theory', family: 'Citrus', profile: 'Citrus / Bright / Clean',
    caption: 'The snap of freshly peeled citrus.', price: 74,
    description: 'Tart bergamot and the bitter edge of grapefruit peel meet fragrant neroli. A clean, sheer base softens the brightness without letting it disappear.',
    notes: ['Bergamot, grapefruit peel', 'Neroli, lavender', 'Pale woods, white musk'],
    moods: { Citrus: 3, Fresh: 2, Clean: 3, Floral: 1 },
  },
];

export type Experience = {
  id: 'walk-in' | 'private-events' | 'off-site' | 'wholesale';
  number: string;
  title: string;
  caption: string;
  description: string;
  action: string;
  highlights: string[];
  position?: string;
};

export const experiences: Experience[] = [
  {
    id: 'walk-in', number: '01', title: 'Walk-In Perfumery', caption: 'Create your own fragrance in the studio.',
    description: 'Explore fragrance families, experiment with individual notes, and blend a scent of your own with a perfumer at your side. Come curious; no experience is necessary.',
    action: 'Discover walk-in', highlights: ['Guided scent exploration', 'Professional-grade fragrance materials', 'Your own bottled eau de parfum'], position: '51% center',
  },
  {
    id: 'private-events', number: '02', title: 'Private Events', caption: 'Make your celebration unforgettable.',
    description: 'Gather around the perfume bar for a guided blend. From birthdays and bridal celebrations to team outings, every guest leaves with a fragrance that reminds them of the occasion.',
    action: 'Plan your event', highlights: ['A private, hosted session', 'A bespoke experience for your group', 'A fragrance keepsake for each guest'], position: '52% center',
  },
  {
    id: 'off-site', number: '03', title: 'Off-Site Activations', caption: 'Bring the perfume bar to your event.',
    description: 'We bring the tools, scents, and guidance of our studio to you. It can be a walk-up discovery bar or a full workshop, designed around your venue, audience, and occasion.',
    action: 'Bring the experience', highlights: ['Mobile perfume bar and studio team', 'Designed around your venue and audience', 'Brand, museum, and corporate programs'], position: '50% center',
  },
  {
    id: 'wholesale', number: '04', title: 'Wholesale', caption: 'Bring Creo to your customers.',
    description: 'Discover a small-batch fragrance collection for shops and spaces that take scent seriously. We work with retailers, hospitality teams, and creative partners on considered assortments and custom projects.',
    action: 'Explore wholesale', highlights: ['A curated, retail-ready collection', 'Support with product selection and display', 'Custom fragrance and gifting opportunities'], position: '51% center',
  },
];

export const events = ['Private parties', 'Bridal events', 'Corporate experiences', 'Brand activations', 'Museums & cultural events', 'Other gathering'];

export const ingredients = [
  { id: 'bergamot', family: 'Citrus', name: 'Bergamot', character: 'Bright / Tart / Green', description: 'A bright thread of bittersweet citrus, rounded by a soft, tea-like floral edge.', role: 'Top note', pairing: 'citrus-theory' },
  { id: 'jasmine', family: 'Floral', name: 'Jasmine', character: 'Lush / White / Floral', description: 'An opulent white flower with a delicate green edge. It brings life and depth to the middle of a blend.', role: 'Heart note', pairing: 'after-rain' },
  { id: 'cedarwood', family: 'Woody', name: 'Cedarwood', character: 'Dry / Resinous / Woody', description: 'Dry pencil shavings, warm timber, and a hint of resin. Cedar gives a fragrance shape and structure.', role: 'Base note', pairing: 'velvet-woods' },
  { id: 'lavender', family: 'Aromatic', name: 'Lavender', character: 'Herbal / Airy / Floral', description: 'An airy herbal note with a softly floral center. Its freshness is clean, dry, and a little camphorous.', role: 'Heart note', pairing: 'citrus-theory' },
  { id: 'cardamom', family: 'Spicy', name: 'Cardamom', character: 'Warm / Spiced / Green', description: 'Freshly cracked pods release a green brightness above a warm, lingering spice.', role: 'Top note', pairing: 'velvet-woods' },
  { id: 'vanilla', family: 'Gourmand', name: 'Vanilla Bean', character: 'Soft / Sweet / Balsamic', description: 'Soft, enveloping sweetness with a warmth that stays close to the skin.', role: 'Base note', pairing: 'golden-hour' },
  { id: 'fig-leaf', family: 'Green', name: 'Fig Leaf', character: 'Leafy / Milky / Crisp', description: 'The crisp, green scent of a torn fig leaf, with the gentlest hint of creamy sap.', role: 'Top note', pairing: 'after-rain' },
  { id: 'ambrette', family: 'Musk', name: 'Ambrette', character: 'Soft / Musky / Nutty', description: 'A botanical musk with a warm, slightly nutty quality that melts into the scent of skin.', role: 'Base note', pairing: 'after-rain' },
];

export type Ingredient = (typeof ingredients)[number];

export const storyNotes = [
  { name: 'Bergamot', role: 'Top note', description: 'Bitter citrus with a tea-like floral edge.' },
  { name: 'Vanilla', role: 'Base note', description: 'Soft, resinous sweetness and a lingering warmth.' },
  { name: 'Cedarwood', role: 'Base note', description: 'Dry, clean timber with a trace of warm resin.' },
  { name: 'Jasmine', role: 'Heart note', description: 'Luminous white petals with a slightly green edge.' },
  { name: 'Sandalwood', role: 'Base note', description: 'Creamy, smooth wood that softens a blend.' },
  { name: 'Musk', role: 'Base note', description: 'A sheer, comforting warmth that resembles skin.' },
  { name: 'Citrus', role: 'Top note', description: 'A quick, bright burst of zest and fresh peel.' },
  { name: 'Rose', role: 'Heart note', description: 'Velvety petals with a green, dewy freshness.' },
];

export const sessions = [
  { id: 'studio', name: 'Studio Blending', duration: '60 min', price: 65, unit: 'per guest', description: 'An introduction to blending, with a 30 mL fragrance to take home.' },
  { id: 'signature', name: 'Signature Perfumery', duration: '90 min', price: 95, unit: 'per guest', description: 'A deeper study of notes and structure, with your own 50 mL eau de parfum.' },
  { id: 'for-two', name: 'Scent for Two', duration: '90 min', price: 165, unit: 'for two', description: 'A shared studio session for two, each with a 50 mL fragrance of your own.' },
];

export const nav = [
  { href: '#shop', name: 'Shop' },
  { href: '#experiences', name: 'Experiences' },
  { href: '#private-events', name: 'Private Events' },
  { href: '#wholesale', name: 'Wholesale' },
  { href: '#about', name: 'About' },
];

export const image = (name: string) => `/images/${name}.webp`;
export const money = (value: number) => `$${value.toFixed(value % 1 ? 2 : 0)}`;

export function localDate(date: Date) {
  const two = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

export function displayDate(value: string, long = false) {
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat('en-US', { weekday: long ? 'long' : 'short', month: long ? 'long' : 'short', day: 'numeric', year: long ? 'numeric' : undefined }).format(date);
}