// SAMPLE NEWS — replace with real articles (or load from your CMS/API).
import type { NewsCategory, NewsPost } from '@/features/news/types';

export const NEWS_CATEGORIES: NewsCategory[] = ['New Store', 'New Product', 'Campaign', 'Event', 'Franchise News', 'Media'];

export const NEWS: NewsPost[] = [
  { slug: 'franchise-program-launch', category: 'Franchise News', date: '2026-10-01', emoji: '🤝', gradient: 'from-brand-yellow to-brand-orange',
    title: 'WOW POTATO opens its franchise program',
    excerpt: 'We are inviting partners to build WOW POTATO in their city.',
    body: ['We are excited to open our franchise program to qualified partners across Cambodia and beyond.', 'Our goal is simple: build WOW POTATO with partners who share our passion for great fries and happy customers.', 'This is sample content — replace it with your official announcement.'] },
  { slug: 'new-flavor-drop', category: 'New Product', date: '2026-09-15', emoji: '🌶️', gradient: 'from-brand-red to-brand-orange',
    title: 'New limited-edition flavor lands in stores',
    excerpt: 'A bold new seasoning, for a limited time only.',
    body: ['Our culinary team has been cooking up something special.', 'This is sample content — replace it with your product launch details.'] },
  { slug: 'kids-birthday-parties', category: 'Event', date: '2026-08-28', emoji: '🎂', gradient: 'from-brand-yellow to-brand-potato',
    title: 'Celebrate birthdays the WOW way',
    excerpt: 'Book a WOW POTATO birthday party and make it unforgettable.',
    body: ['Birthday parties are now available at selected locations.', 'This is sample content — replace it with your event details.'] },
  { slug: 'new-aeon-store', category: 'New Store', date: '2026-08-05', emoji: '🏬', gradient: 'from-brand-tile to-brand-soft',
    title: 'Another WOW POTATO store, another reason to smile',
    excerpt: 'Our store family keeps growing inside AEON malls.',
    body: ['We are growing, one store at a time.', 'This is sample content — replace it with your store opening news.'] },
  { slug: 'summer-campaign', category: 'Campaign', date: '2026-07-12', emoji: '☀️', gradient: 'from-brand-orange to-brand-yellow',
    title: 'Summer of Smiles campaign kicks off',
    excerpt: 'Special combos and fun activations all summer long.',
    body: ['Summer is here and so are the deals.', 'This is sample content — replace it with campaign details.'] },
  { slug: 'media-feature', category: 'Media', date: '2026-06-20', emoji: '📰', gradient: 'from-brand-soft to-brand-tile',
    title: 'WOW POTATO featured in the press',
    excerpt: 'Our story, told by the media.',
    body: ['Add your press mention or media coverage here.', 'This is sample content.'] },
];
