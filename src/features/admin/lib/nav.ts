import {
  Activity, BarChart3, Boxes, CalendarDays, Handshake, ImageIcon, LayoutDashboard,
  Newspaper, Settings, ShieldCheck, Store, TrendingUp, UtensilsCrossed, type LucideIcon,
} from 'lucide-react';

export interface NavItem { href: string; label: string; icon: LucideIcon; title?: string }
export interface NavSection { title: string; items: NavItem[] }

export const NAV: NavSection[] = [
  { title: 'Overview', items: [{ href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard }] },
  { title: 'Business Management', items: [
    { href: '/admin/products', label: 'Products', icon: Boxes },
    { href: '/admin/investors', label: 'Investors', icon: TrendingUp },
    { href: '/admin/franchise', label: 'Franchise Applications', icon: Handshake },
    { href: '/admin/stores', label: 'Stores', icon: Store },
    { href: '/admin/menu', label: 'Menu Management', icon: UtensilsCrossed },
  ] },
  { title: 'Content Management', items: [
    { href: '/admin/events', label: 'Events', icon: CalendarDays },
    { href: '/admin/news', label: 'News & Articles', icon: Newspaper },
    { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
  ] },
  { title: 'System Management', items: [
    { href: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
    { href: '/admin/team', label: 'Team & Permissions', icon: ShieldCheck },
    { href: '/admin/activity-logs', label: 'Activity Logs', icon: Activity },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ] },
];

export const ALL_NAV: NavItem[] = NAV.flatMap((s) => s.items);
export function findNav(pathname: string): NavItem | undefined {
  return ALL_NAV.find((i) => pathname === i.href || pathname.startsWith(`${i.href}/`));
}
