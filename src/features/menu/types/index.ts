export interface MenuHero {
  name: string;
  badge: string;
  image: string;
  emoji: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  image: string;
  emoji: string;
  /** Tailwind classes */
  bg: string;
  /** Tailwind classes */
  text: string;
  /** Size options with price, e.g. Large / Mega / Jumbo */
  sizes?: { label: string; pieces: number; price: string }[];
  /** Small note under the price, e.g. "Up to 3 flavors" */
  note?: string;
}

export interface CustomProduct {
  id: string;
  category: string;
  name: string;
  emoji: string;
  image?: string;
  tag?: string;
  gradient: string;
  desc: string;
  sizes: string[];
  flavors?: string[];
}

export interface ShowcaseItem {
  id: string;
  /** Small line above the name, e.g. "The WOW signature" */
  kicker: string;
  name: string;
  desc: string;
  badge: string;
  image: string;
  /** Background color of the whole panel (any CSS color) */
  bg: string;
  /** Big circle behind the product */
  accent: string;
  /** Main text color */
  ink: string;
  /** Light panel with white text: adds a text shadow and uses the dark button. */
  lightBackground?: boolean;
}
