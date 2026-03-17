import type { Product, Order, CartItem, ShippingInfo, JournalPost } from '@/types';

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'penumbra-obsidian',
    name: 'Penumbra Obsidian',
    referenceCode: 'PN-01-001',
    price: 3400,
    cardDescription: 'Matte black stealth with striking off-white contrast. No date window. No distractions. Just you, the time, and that tiny ember reminding you the watch is alive.',
    description: 'Total blackout case meets a striking off-white dial. The watch for when you already know what time it is. 39 mm of matte black DLC titanium featuring an off-white dial with a single Ember dot to prove it’s alive.',
    imageUrls: [
      '/image/penumbra-obsidian-front.png',
      '/image/penumbra-obsidian-angle.png',
      '/image/penumbra-obsidian-macro.png',
    ],
    tryOnOverlayUrl: '/image/penumbra-obsidian-transparent.png',
    stock: 10,
    featured: true,
    specs: [
      { label: 'Case', value: '39 mm Grade 5 titanium, black DLC, matte bead-blasted' },
      { label: 'Dial', value: 'Off-white' },
      { label: 'Hands', value: 'Gunmetal dauphine with Ember tip' },
      { label: 'Movement', value: 'Modified Sellita SW300-1, perlage & Côtes de Genève' },
      { label: 'Water resistance', value: '100 m' },
      { label: 'Strap', value: 'Black cordovan on DLC clasp' },
    ],
  },
  {
    id: 'penumbra-gunmetal',
    name: 'Penumbra Gunmetal',
    referenceCode: 'PN-01-002',
    price: 3600,
    cardDescription: 'Steel that disappears until light finds it. Charcoal sunburst dial, Sellita SW300-1.',
    description: 'Steel that disappears until light finds it. Charcoal sunburst dial in brushed dark 904L steel with a decorated SW300-1 movement.',
    imageUrls: [
      '/image/penumbra-gunmetal-front.png',
      '/image/penumbra-gunmetal-angle.png',
      '/image/penumbra-gunmetal-macro.png',
    ],
    tryOnOverlayUrl: '/image/penumbra-gunmetal-transparent.png',
    stock: 5,
    featured: true,
    specs: [
      { label: 'Case', value: '39 mm brushed dark 904L steel' },
      { label: 'Dial', value: 'Charcoal sunburst' },
      { label: 'Hands', value: 'Polished steel dauphine with Ember tip' },
      { label: 'Movement', value: 'Modified Sellita SW300-1, decorated' },
      { label: 'Water resistance', value: '100 m' },
      { label: 'Strap', value: 'Matte black metal bracelet' },
    ],
  },
  {
    id: 'penumbra-eclipse',
    name: 'Penumbra Eclipse',
    referenceCode: 'PN-01-003',
    price: 4200,
    cardDescription: 'The moment light returns. 100 pieces per year. Deep midnight blue with black accents.',
    description: 'The moment light returns. Deep midnight navy blue ceramic dial with black-filled accents, limited to 100 pieces per year.',
    imageUrls: [
      '/image/penumbra-eclipse-front.png',
      '/image/penumbra-eclipse-angle.png',
      '/image/penumbra-eclipse-macro.png',
    ],
    tryOnOverlayUrl: '/image/penumbra-eclipse-transparent.png',
    stock: 0,
    featured: true,
    specs: [
      { label: 'Case', value: '39 mm brushed gunmetal' },
      { label: 'Dial', value: 'Deep midnight navy blue ceramic' },
      { label: 'Movement', value: 'Modified Sellita SW300-1 with custom rotor' },
      { label: 'Edition', value: '100 pieces annually' },
      { label: 'Hands', value: 'Black-filled steel with Ember seconds tip' },
      { label: 'Strap', value: 'Dark navy leather on deployant clasp' },
    ],
  },
];

const MOCK_JOURNAL_POSTS: JournalPost[] = [
  {
    slug: 'on-restraint',
    title: 'On Restraint',
    author: 'Luca, Founder',
    date: '12 November 2025',
    imageUrl: '/image/penumbra-journal-restraint.png',
    excerpt: 'I once owned a watch with seventeen complications. I never used a single one. That’s when I started Penumbra.',
    content: [
      'I once owned a watch with seventeen complications. I never used a single one.',
      'It was a masterpiece of engineering, a tiny mechanical city on my wrist. It could tell me the phase of the moon in Zurich and the time in a city I’d never visit. And every time I looked at it, I felt nothing. Just noise.',
      'That is when I started Penumbra. The idea was simple: remove everything that was not essential. Build a watch that did not shout for attention but earned it with proportion, finishing, and focus on telling time beautifully.',
      'Restraint is not limitation. It is focus. It is the confidence to say no to a thousand things so the one thing you say yes to is excellent.',
    ],
  },
  {
    slug: 'the-ember-dot',
    title: 'The Ember Dot',
    author: 'The Penumbra Team',
    date: '28 October 2025',
    imageUrl: '/image/penumbra-journal-ember.png',
    excerpt: 'Why is there a single, tiny, warm dot on the seconds hand of every Penumbra watch? It’s a reminder that even the darkest watch should have a pulse.',
    content: [
      'We get asked about the ember dot a lot. It is the only point of color on an otherwise monochromatic dial.',
      'For us, it is a reminder that these watches are not sterile objects. They are alive, driven by a tiny oscillating balance wheel.',
      'That single warm ember is a nod to the human touch inside the machine.',
    ],
  },
];

export const getProducts = async (): Promise<Product[]> => MOCK_PRODUCTS;

export const getFeaturedProducts = async (): Promise<Product[]> => MOCK_PRODUCTS.filter((product) => product.featured);

export const getProductById = async (id: string): Promise<Product | undefined> =>
  MOCK_PRODUCTS.find((product) => product.id === id);

export const createOrder = async (
  items: CartItem[],
  shippingInfo: ShippingInfo
): Promise<Order> => {
  if (items.length === 0) {
    throw new Error('Cannot create an order with an empty cart.');
  }

  const computedTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const timestamp = Date.now();
  return {
    id: `mock-order-${timestamp}`,
    userId: 'guest',
    items: items.map((item) => ({
      productId: item.id,
      name: item.name,
      priceAtPurchase: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrls[0],
    })),
    total: computedTotal,
    status: 'pending',
    shippingInfo,
    stripeSessionId: `mock-session-${timestamp}`,
    createdAt: new Date(),
  };
};

export const getJournalPosts = async (): Promise<JournalPost[]> => MOCK_JOURNAL_POSTS;

export const getJournalPostBySlug = async (slug: string): Promise<JournalPost | undefined> =>
  MOCK_JOURNAL_POSTS.find((post) => post.slug === slug);
