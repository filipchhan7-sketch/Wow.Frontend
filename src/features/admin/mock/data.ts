// DEMO DATA ONLY — sample values for the Phase 1 UI. Not real WOW POTATO business information.
import type {
  ActivityLog, Application, ApplicationStatus, Article, Banner, EventItem, Investor, InvestorStatus,
  MenuCategory, Notification, Priority, Product, Store, TeamMember,
} from '@/features/admin/types/models';
import { INVESTMENT_RANGES } from '@/features/admin/lib/constants';

const BASE = new Date('2026-11-21T09:00:00Z').getTime();
const DAY = 86_400_000;
const ago = (days: number, hours = 0): string => new Date(BASE - days * DAY - hours * 3_600_000).toISOString();
const IMG = '/images/optimized';

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Golden Longest Fries', description: 'Big, golden, extra-long fries with your choice of seasoning.', image: `${IMG}/longest-fries.webp`, category: 'Fries', price: 9.99, available: true, featured: true, seasonal: false, updatedAt: ago(1) },
  { id: 'p2', name: 'Signature Mix', description: 'Our signature seasoned fries with a house mix.', image: `${IMG}/signature-mix.webp`, category: 'Fries', price: 3.57, available: true, featured: true, seasonal: false, updatedAt: ago(3) },
  { id: 'p3', name: 'Spicy Long Potato', description: 'Long potato fries dusted with a fiery spice blend.', image: `${IMG}/spicy-long-potato.webp`, category: 'Fries', price: 3.57, available: true, featured: false, seasonal: false, updatedAt: ago(5) },
  { id: 'p4', name: 'Chicken Pop', description: 'Bite-sized crispy chicken, perfect for sharing.', image: `${IMG}/chicken-pop.webp`, category: 'Chicken & Sides', price: 4.25, available: true, featured: false, seasonal: false, updatedAt: ago(6) },
  { id: 'p5', name: 'Fried Nugget', description: 'Golden fried nuggets with a crunchy coating.', image: `${IMG}/fried-nugget.webp`, category: 'Chicken & Sides', price: 4.5, available: true, featured: false, seasonal: false, updatedAt: ago(8) },
  { id: 'p6', name: 'Chicken Ring', description: 'Crispy chicken rings, fun to dip.', image: `${IMG}/chicken-ring.webp`, category: 'Chicken & Sides', price: 4.75, available: false, featured: false, seasonal: false, updatedAt: ago(9) },
  { id: 'p7', name: 'Chicken Wing', description: 'Juicy wings tossed in WOW sauce.', image: `${IMG}/chicken-wing.webp`, category: 'Chicken & Sides', price: 5.2, available: true, featured: true, seasonal: false, updatedAt: ago(11) },
  { id: 'p8', name: 'Iced Lemon Tea', description: 'Refreshing iced lemon tea.', image: '', category: 'Drinks', price: 1.9, available: true, featured: false, seasonal: false, updatedAt: ago(14) },
  { id: 'p9', name: 'Cola', description: 'Chilled cola.', image: '', category: 'Drinks', price: 1.5, available: true, featured: false, seasonal: false, updatedAt: ago(14) },
  { id: 'p10', name: 'Holiday Cheese Fries', description: 'Limited-time cheesy fries for the festive season.', image: `${IMG}/signature-mix.webp`, category: 'Seasonal', price: 5.99, available: true, featured: true, seasonal: true, updatedAt: ago(2) },
  { id: 'p11', name: 'Mango Chili Fries', description: 'Sweet and spicy seasonal seasoning.', image: `${IMG}/spicy-long-potato.webp`, category: 'Seasonal', price: 4.99, available: false, featured: false, seasonal: true, updatedAt: ago(20) },
  { id: 'p12', name: 'Hana Combo Box', description: 'A box of fries, nuggets and a drink.', image: `${IMG}/hana-na.webp`, category: 'Chicken & Sides', price: 8.5, available: true, featured: false, seasonal: false, updatedAt: ago(4) },
];

const FIRST = ['Sokha', 'Mei', 'Arun', 'Linh', 'Daniel', 'Aisha', 'Kenji', 'Priya', 'Omar', 'Chloe', 'Rafael', 'Nara', 'Tomas', 'Yuki', 'Hassan', 'Elena', 'Vannak', 'Sarah', 'Ahmad', 'Ploy'];
const LAST = ['Chan', 'Tan', 'Sok', 'Nguyen', 'Lim', 'Rahman', 'Sato', 'Patel', 'Khalid', 'Wong', 'Santos', 'Pich', 'Novak', 'Mori', 'Ali', 'Petrova', 'Heng', 'Lee', 'Yusof', 'Kaew'];
const COMPANIES = ['Golden Ventures', 'Sunrise Foods', 'Harbor Capital', 'Bright Bites Group', 'Lotus Holdings', 'Northstar F&B', 'Orchid Partners', 'Peak Hospitality'];
const COUNTRIES = ['Cambodia', 'England', 'Vietnam', 'Malaysia', 'Indonesia', 'Philippines', 'Singapore', 'Japan', 'UAE', 'Australia'];
const TERRITORIES: Record<string, string[]> = {
  Cambodia: ['Siem Reap', 'Battambang'], England: ['London', 'Manchester'], Vietnam: ['Ho Chi Minh City', 'Hanoi'],
  Malaysia: ['Kuala Lumpur', 'Penang'], Indonesia: ['Jakarta', 'Bali'], Philippines: ['Manila', 'Cebu'],
  Singapore: ['Singapore Central'], Japan: ['Tokyo', 'Osaka'], UAE: ['Dubai', 'Abu Dhabi'], Australia: ['Sydney', 'Melbourne'],
};
const CTRY_WEIGHT = [0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 1, 0, 2, 3, 4, 6, 0, 1, 2, 5, 3, 7];

function person(i: number) {
  const first = FIRST[i % FIRST.length];
  const last = LAST[(i * 7 + 3) % LAST.length];
  const country = COUNTRIES[CTRY_WEIGHT[i % CTRY_WEIGHT.length]];
  const terr = TERRITORIES[country];
  return {
    name: `${first} ${last}`,
    email: `${first}.${last}@example.com`.toLowerCase(),
    phone: `+${country === 'England' ? 44 : 60 + (i % 30)} 12 ${String(300 + i * 13).padStart(3, '0')} ${String(4000 + i * 37).slice(-4)}`,
    company: COMPANIES[i % COMPANIES.length],
    country,
    territory: terr[i % terr.length],
    range: INVESTMENT_RANGES[i % INVESTMENT_RANGES.length],
  };
}

const INV_STATUS: InvestorStatus[] = ['New', 'Contacted', 'Qualified', 'Partner', 'New', 'Contacted', 'Qualified', 'Declined'];
export const INVESTORS: Investor[] = Array.from({ length: 28 }, (_, i) => ({
  id: `inv${i + 1}`, ...person(i + 2), appliedAt: ago(i * 6 + 1), status: INV_STATUS[i % INV_STATUS.length],
}));

const APP_STATUS: ApplicationStatus[] = ['Pending', 'Under Review', 'Approved', 'Pending', 'Rejected', 'Under Review', 'Pending', 'Approved'];
const PRIOS: Priority[] = ['High', 'Medium', 'Low', 'Medium', 'High', 'Low'];
export const APPLICATIONS: Application[] = Array.from({ length: 32 }, (_, i) => ({
  id: `app${i + 1}`, ...person(i + 5), submittedAt: ago(i * 3 + (i % 3), i % 5),
  status: APP_STATUS[i % APP_STATUS.length], priority: PRIOS[i % PRIOS.length], notes: [],
}));

export const STORES: Store[] = [
  { id: 's1', name: 'WOW POTATO — AEON Mall Phnom Penh', image: `${IMG}/award-top.webp`, address: 'AEON Mall Phnom Penh, Sothearos Blvd', city: 'Phnom Penh', country: 'Cambodia', phone: '+855 12 000 111', hours: '09:00 – 22:00', lat: 11.5475, lng: 104.9313, status: 'Active' },
  { id: 's2', name: 'WOW POTATO — AEON Mall Sen Sok City', image: `${IMG}/hana-na.webp`, address: 'AEON Mall Sen Sok City', city: 'Phnom Penh', country: 'Cambodia', phone: '+855 12 000 222', hours: '09:00 – 22:00', lat: 11.5991, lng: 104.8826, status: 'Active' },
  { id: 's3', name: 'WOW POTATO — AEON Mall Mean Chey', image: `${IMG}/franchise-a1.webp`, address: 'AEON Mall Mean Chey', city: 'Phnom Penh', country: 'Cambodia', phone: '+855 12 000 333', hours: '09:00 – 22:00', lat: 11.4833, lng: 104.9155, status: 'Active' },
  { id: 's4', name: 'WOW POTATO — Siem Reap Pop-up', image: `${IMG}/franchise-a2.webp`, address: 'Pub Street Area', city: 'Siem Reap', country: 'Cambodia', phone: '+855 12 000 444', hours: '11:00 – 23:00', lat: 13.3547, lng: 103.8546, status: 'Inactive' },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'c1', name: 'Fries', emoji: '🍟', productIds: ['p1', 'p2', 'p3'] },
  { id: 'c2', name: 'Chicken & Sides', emoji: '🍗', productIds: ['p4', 'p5', 'p6', 'p7', 'p12'] },
  { id: 'c3', name: 'Drinks', emoji: '🥤', productIds: ['p8', 'p9'] },
  { id: 'c4', name: 'Seasonal Products', emoji: '🎄', productIds: ['p10', 'p11'] },
];

export const EVENTS: EventItem[] = [
  { id: 'e1', title: 'Grand Opening: Siem Reap', description: 'Free sample fries and mascot meet-and-greet.', date: '2026-12-05', location: 'Siem Reap', banner: `${IMG}/award-top.webp`, status: 'Published' },
  { id: 'e2', title: 'Franchise Open Day', description: 'Meet the team and learn about franchise opportunities.', date: '2026-12-18', location: 'Phnom Penh HQ', banner: `${IMG}/franchise-a1.webp`, status: 'Published' },
  { id: 'e3', title: 'Holiday Fries Festival', description: 'Seasonal menu launch with live music.', date: '2026-12-24', location: 'AEON Mall Phnom Penh', banner: '', status: 'Draft' },
  { id: 'e4', title: 'Anniversary Celebration', description: 'Two years of WOW. Special deals all day.', date: '2026-10-12', location: 'All stores', banner: `${IMG}/hana-na.webp`, status: 'Published' },
  { id: 'e5', title: 'Street Food Fair', description: 'WOW POTATO booth at the city street food fair.', date: '2026-09-20', location: 'Riverside', banner: '', status: 'Published' },
];

export const ARTICLES: Article[] = [
  { id: 'n1', title: 'WOW POTATO opens its third store', description: 'Our newest location brings the longest fries to Mean Chey.', category: 'Company News', author: 'Content Team', date: '2026-11-10', cover: `${IMG}/franchise-a1.webp`, status: 'Published', seoTitle: 'WOW POTATO opens third store', seoDescription: 'Longest fries now at AEON Mall Mean Chey.' },
  { id: 'n2', title: 'Why franchise with WOW POTATO?', description: 'A look at our franchise model and support.', category: 'Franchise', author: 'Franchise Team', date: '2026-11-02', cover: `${IMG}/franchise-a2.webp`, status: 'Published', seoTitle: 'Franchise WOW POTATO', seoDescription: 'Learn about our franchise model.' },
  { id: 'n3', title: 'Seasonal menu sneak peek', description: 'Holiday cheese fries are coming.', category: 'Menu', author: 'Content Team', date: '2026-11-25', cover: '', status: 'Draft', seoTitle: '', seoDescription: '' },
];

export const BANNERS: Banner[] = [
  { id: 'b1', title: 'The Longest Fries. The Biggest Smiles.', subtitle: 'Golden, crispy and made to share.', ctaText: 'See the menu', ctaUrl: '/menu', image: `${IMG}/longest-fries.webp`, active: true },
  { id: 'b2', title: 'Build WOW POTATO with us', subtitle: 'Franchise opportunities across the region.', ctaText: 'Apply now', ctaUrl: '/franchise/apply', image: `${IMG}/franchise-a1.webp`, active: true },
  { id: 'b3', title: 'Holiday Cheese Fries', subtitle: 'Limited time only.', ctaText: 'Order now', ctaUrl: '/menu', image: `${IMG}/signature-mix.webp`, active: false },
];

export const TEAM: TeamMember[] = [
  { id: 't1', name: 'Admin', email: 'admin@wowpotato.com', role: 'Super Admin', active: true, lastActive: ago(0, 0.2), online: true },
  { id: 't2', name: 'Sophea Kim', email: 'sophea@wowpotato.com', role: 'Product Manager', active: true, lastActive: ago(0, 2), online: true },
  { id: 't3', name: 'Daniel Park', email: 'daniel@wowpotato.com', role: 'Franchise Manager', active: true, lastActive: ago(0, 5), online: false },
  { id: 't4', name: 'Maya Lopez', email: 'maya@wowpotato.com', role: 'Content Manager', active: true, lastActive: ago(1), online: true },
  { id: 't5', name: 'Chenda Roth', email: 'chenda@wowpotato.com', role: 'Admin', active: false, lastActive: ago(24), online: false },
];

export const ACTIVITY: ActivityLog[] = [
  { id: 'a1', admin: 'Sophea Kim', action: 'Created', module: 'Products', description: 'Created a new product: Holiday Cheese Fries', at: ago(0, 1) },
  { id: 'a2', admin: 'Daniel Park', action: 'Approved', module: 'Franchise', description: 'Approved franchise application', at: ago(0, 3) },
  { id: 'a3', admin: 'Maya Lopez', action: 'Published', module: 'Events', description: 'Published a company event: Franchise Open Day', at: ago(0, 6) },
  { id: 'a4', admin: 'Sophea Kim', action: 'Updated', module: 'Products', description: 'Updated product price: Golden Longest Fries', at: ago(1) },
  { id: 'a5', admin: 'Admin', action: 'Created', module: 'Stores', description: 'Created a new store: Siem Reap Pop-up', at: ago(2) },
  { id: 'a6', admin: 'Daniel Park', action: 'Received', module: 'Franchise', description: 'New franchise application received', at: ago(2, 4) },
  { id: 'a7', admin: 'Maya Lopez', action: 'Published', module: 'News', description: 'Published article: WOW POTATO opens its third store', at: ago(11) },
  { id: 'a8', admin: 'Admin', action: 'Updated', module: 'Settings', description: 'Updated notification settings', at: ago(12) },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'nt1', title: 'New franchise application', body: 'A new application was submitted from England.', at: ago(0, 1), read: false },
  { id: 'nt2', title: 'Investor status changed', body: 'Daniel Park marked an investor as Qualified.', at: ago(0, 4), read: false },
  { id: 'nt3', title: 'Event published', body: 'Franchise Open Day is now live.', at: ago(1), read: true },
];

export const MOCK_INQUIRIES = 148;
