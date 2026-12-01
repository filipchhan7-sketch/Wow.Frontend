export type AdminPageId = 'dashboard' | 'users' | 'orders' | 'settings';

export interface AdminNavItem {
  id: AdminPageId;
  label: string;
  icon: string;
}

export interface AdminStat {
  label: string;
  value: string;
  change: string;
  up: boolean;
}

export interface MonthValue {
  month: string;
  value: number;
}

export interface ActivityItem {
  who: string;
  what: string;
  time: string;
}

export type UserRole = 'Admin' | 'Editor' | 'Viewer';
export type UserStatus = 'Active' | 'Suspended';

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export type OrderStatus = 'Paid' | 'Pending' | 'Refunded';

export interface AdminOrder {
  id: string;
  customer: string;
  total: string;
  status: OrderStatus;
  date: string;
}
