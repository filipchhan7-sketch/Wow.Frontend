import type { ApplicationStatus, InvestorStatus, Priority, ProductCategory, TeamRole } from '@/features/admin/types/models';

export const PRODUCT_CATEGORIES: ProductCategory[] = ['Fries', 'Chicken & Sides', 'Drinks', 'Seasonal'];
export const APPLICATION_STATUSES: ApplicationStatus[] = ['Pending', 'Under Review', 'Approved', 'Rejected'];
export const INVESTOR_STATUSES: InvestorStatus[] = ['New', 'Contacted', 'Qualified', 'Partner', 'Declined'];
export const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];
export const TEAM_ROLES: TeamRole[] = ['Super Admin', 'Admin', 'Product Manager', 'Franchise Manager', 'Content Manager'];
export const INVESTMENT_RANGES = ['USD 50k – 100k', 'USD 100k – 250k', 'USD 250k – 500k', 'USD 500k+'];

/** Consistent status colours used by badges AND charts. */
export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  Pending: '#D49400',
  'Under Review': '#2563EB',
  Approved: '#16A34A',
  Rejected: '#920920',
};

export const ROLE_PERMISSIONS: Record<TeamRole, string[]> = {
  'Super Admin': ['Products', 'Investors', 'Franchise', 'Stores', 'Menu', 'Events', 'News', 'Banners', 'Team', 'Reports', 'Settings'],
  Admin: ['Products', 'Investors', 'Franchise', 'Stores', 'Menu', 'Events', 'News', 'Banners', 'Reports'],
  'Product Manager': ['Products', 'Menu', 'Stores'],
  'Franchise Manager': ['Investors', 'Franchise', 'Reports'],
  'Content Manager': ['Events', 'News', 'Banners'],
};

export const CURRENT_ADMIN = { name: 'Admin', email: 'admin@wowpotato.com', role: 'Super Admin' as TeamRole };
