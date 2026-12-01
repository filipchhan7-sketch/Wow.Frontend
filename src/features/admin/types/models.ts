// Phase 1 admin models. All data is DEMO data held in local React state — no backend.

export type ProductCategory = 'Fries' | 'Chicken & Sides' | 'Drinks' | 'Seasonal';
export interface Product {
  id: string; name: string; description: string; image: string;
  category: ProductCategory; price: number; available: boolean;
  featured: boolean; seasonal: boolean; updatedAt: string;
}

export type InvestorStatus = 'New' | 'Contacted' | 'Qualified' | 'Partner' | 'Declined';
export interface Investor {
  id: string; name: string; email: string; phone: string; company: string;
  country: string; territory: string; range: string; appliedAt: string;
  status: InvestorStatus;
}

export type ApplicationStatus = 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
export type Priority = 'High' | 'Medium' | 'Low';
export interface ApplicationNote { id: string; text: string; at: string; author: string }
export interface Application {
  id: string; name: string; company: string; email: string; phone: string;
  country: string; territory: string; range: string; submittedAt: string;
  status: ApplicationStatus; priority: Priority; notes: ApplicationNote[];
}

export interface Store {
  id: string; name: string; image: string; address: string; city: string; country: string;
  phone: string; hours: string; lat: number; lng: number; status: 'Active' | 'Inactive';
}

export interface MenuCategory { id: string; name: string; emoji: string; productIds: string[] }

export interface EventItem {
  id: string; title: string; description: string; date: string; location: string;
  banner: string; status: 'Draft' | 'Published';
}

export interface Article {
  id: string; title: string; description: string; category: string; author: string;
  date: string; cover: string; status: 'Draft' | 'Published'; seoTitle: string; seoDescription: string;
}

export interface Banner {
  id: string; title: string; subtitle: string; ctaText: string; ctaUrl: string;
  image: string; active: boolean;
}

export type TeamRole = 'Super Admin' | 'Admin' | 'Product Manager' | 'Franchise Manager' | 'Content Manager';
export interface TeamMember {
  id: string; name: string; email: string; role: TeamRole; active: boolean;
  lastActive: string; online: boolean;
}

export interface ActivityLog {
  id: string; admin: string; action: string; module: string; description: string; at: string;
}

export interface Notification { id: string; title: string; body: string; at: string; read: boolean }
