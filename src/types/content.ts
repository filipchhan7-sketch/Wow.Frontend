export interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  [key: string]: string;
}

export interface SiteInfo {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  social: SocialLinks;
}

export interface NavItem {
  to: string;
  label: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number | string;
  suffix?: string;
  /** false => rendered as a dashed "pending approval" placeholder */
  approved: boolean;
}

export type TimelineState = 'done' | 'now' | 'next';

export interface TimelineItem {
  title: string;
  text: string;
  state: TimelineState;
  emoji: string;
}

export interface SmileItem {
  letter: string;
  title: string;
  text: string;
}

export interface EmojiTextItem {
  emoji: string;
  title: string;
  text: string;
}

export interface StoreFormat {
  name: string;
  emoji: string;
  where: string;
  size: string;
}

export interface SupportArea {
  emoji: string;
  title: string;
  items: string[];
}

export interface FranchiseRegion {
  name: string;
  flag: string;
  status: string;
  text: string;
}

export interface EventType {
  emoji: string;
  title: string;
}
