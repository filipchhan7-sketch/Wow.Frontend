export type MilestoneIcon = 'store' | 'pin' | 'star';

export interface StoreMilestone {
  id: number;
  /** Opening year shown under the photo, e.g. '2024'. Leave '' until confirmed. */
  year: string;
  storeName: string;
  location: string;
  /** Path inside /public. */
  image: string;
  icon?: MilestoneIcon;
}

// Listed oldest → newest. To add a store, append one object — the timeline lays itself out.
// TODO: swap in a real photo of each branch.
export const STORE_MILESTONES: StoreMilestone[] = [
  {
    id: 1,
    year: '2025',
    storeName: 'WOW POTATO Sen Sok',
    location: 'AEON Mall Sen Sok City, Phnom Penh',
    image: '/images/optimized/franchise-a2.webp',
  },
  {
    id: 2,
    year: '2025',
    storeName: 'WOW POTATO Mean Chey',
    location: 'AEON Mall Mean Chey, Phnom Penh',
    image: '/images/A3%20Light.png',
  },
  {
    id: 3,
    year: '2026',
    storeName: 'WOW POTATO Phnom Penh',
    location: 'AEON Mall Phnom Penh',
    image: '/images/optimized/franchise-a1.webp',
  },
];
