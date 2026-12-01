export type NewsCategory = 'New Store' | 'New Product' | 'Campaign' | 'Event' | 'Franchise News' | 'Media';

export interface NewsPost {
  slug: string;
  category: NewsCategory;
  /** ISO date, YYYY-MM-DD */
  date: string;
  emoji: string;
  /** Tailwind gradient classes */
  gradient: string;
  title: string;
  excerpt: string;
  body: string[];
}
