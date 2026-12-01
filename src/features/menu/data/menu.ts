// MENU DATA — edit this file to change the menu.
// Photos go in:  public/images/menu/   (use them as '/images/menu/name.png')
// Best format: PNG or WebP cut-out with TRANSPARENT background, ~900px wide.
// If an image is missing, the emoji shows instead, so nothing breaks.
// bg / text = Tailwind classes. Use any color, e.g. 'bg-[#FFB800]'.

import type { MenuHero, MenuItem, ShowcaseItem } from '@/features/menu/types';

export const MENU_HERO: MenuHero = {
  name: 'GOLDEN\nLONGEST FRIES',
  badge: '24K GOLD',
  image: '/images/optimized/longest-fries.webp',
  emoji: '🍟',
};

export const MENU: MenuItem[] = [
  { id: 'golden-longest-fries', name: 'Golden Longest Fries', price: 'USD 9.99', image: '/images/optimized/longest-fries.webp', emoji: '🍟', bg: 'bg-[#3B2418]', text: 'text-white' },
  { id: 'signature-mix', name: 'Signature Mix', price: 'USD 3.57', image: '/images/menu/signature-mix.png', emoji: '🍟', bg: 'bg-[#FFB800]', text: 'text-brand-choc' },
  { id: 'spicy-long-potato', name: 'Spicy Long Potato', price: 'USD 3.57', image: '/images/menu/spicy-long-potato.png', emoji: '🌶️', bg: 'bg-[#B3122E]', text: 'text-white' },
  { id: 'chicken-pop', name: 'Chicken Pop', price: '', image: '/images/menu/chicken-pop.png', emoji: '🍗', bg: 'bg-[#3B2418]', text: 'text-white' },
  { id: 'fried-nugget', name: 'Fried Nugget', price: '', image: '/images/menu/fried-nugget.png', emoji: '🍗', bg: 'bg-[#E8731A]', text: 'text-white' },
  { id: 'chicken-ring', name: 'Chicken Ring', price: '', image: '/images/menu/chicken-ring.png', emoji: '🍩', bg: 'bg-[#A50E27]', text: 'text-white' },
  { id: 'chicken-wing', name: 'Chicken Wing', price: '', image: '/images/menu/chicken-wing.png', emoji: '🍗', bg: 'bg-[#FFF1EC]', text: 'text-brand-choc' },
];

// How many tiles show before the "See all menu" button is pressed.
export const PREVIEW_COUNT: number = 4;

// HOMEPAGE "THE MENU" SHOWCASE — the animated slider on the homepage.
// Fries only. Keep 2–4 items. Images are trimmed cut-outs in public/images/menu-showcase/.
export const MENU_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'golden-longest-fries',
    kicker: 'The WOW signature',
    name: 'Golden Longest Fries',
    desc: 'Big, golden, extra-long fries with your choice of seasoning. A little crunch, a lot of WOW.',
    badge: '24K Gold',
    image: '/images/menu-showcase/longest-fries.webp',
    bg: '#F7AC00',
    accent: '#FFBC2B',
    ink: '#FEF9F3',
    lightBackground: true,
  },
  {
    id: 'signature-mix',
    kicker: 'Cheesy & creamy',
    name: 'Signature Mix',
    desc: 'Our longest fries loaded with golden cheese and creamy herb sauce, served in the Hana-chan box.',
    badge: 'Best seller',
    image: '/images/menu-showcase/signature-mix.webp',
    bg: '#5D0414',
    accent: '#8A1428',
    ink: '#FEF9F3',
  },
  {
    id: 'spicy-long-potato',
    kicker: 'Turn up the heat',
    name: 'Spicy Long Potato',
    desc: 'Extra-long fries smothered in our fiery red sauce. Bold, saucy and made for spice lovers.',
    badge: 'Hot pick',
    image: '/images/menu-showcase/spicy-long-potato.webp',
    bg: '#920920',
    accent: '#B51730',
    ink: '#FEF9F3',
  },
];

// How the showcase starts: 'auto' = slides change by themselves, 'click' = only when the visitor clicks.
// Visitors can switch between the two with the Auto / Click toggle on the slider.
export const MENU_SHOWCASE_DEFAULT_MODE: 'auto' | 'click' = 'auto';
// Seconds each product stays on screen in auto mode.
export const MENU_SHOWCASE_SECONDS: number = 2;
