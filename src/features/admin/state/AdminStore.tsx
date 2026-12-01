'use client';

// Local, in-memory demo store shared by all admin pages (resets on full page reload).
// Phase 2 replaces this with the Spring Boot REST API.
import { createContext, useCallback, useContext, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type {
  ActivityLog, Application, Article, Banner, EventItem, Investor, MenuCategory,
  Notification, Product, Store, TeamMember,
} from '@/features/admin/types/models';
import {
  ACTIVITY, APPLICATIONS, ARTICLES, BANNERS, EVENTS, INVESTORS, MENU_CATEGORIES,
  NOTIFICATIONS, PRODUCTS, STORES, TEAM,
} from '@/features/admin/mock/data';
import { CURRENT_ADMIN } from '@/features/admin/lib/constants';
import { uid } from '@/features/admin/lib/utils';

interface AdminStore {
  products: Product[]; setProducts: Dispatch<SetStateAction<Product[]>>;
  investors: Investor[]; setInvestors: Dispatch<SetStateAction<Investor[]>>;
  applications: Application[]; setApplications: Dispatch<SetStateAction<Application[]>>;
  stores: Store[]; setStores: Dispatch<SetStateAction<Store[]>>;
  categories: MenuCategory[]; setCategories: Dispatch<SetStateAction<MenuCategory[]>>;
  events: EventItem[]; setEvents: Dispatch<SetStateAction<EventItem[]>>;
  articles: Article[]; setArticles: Dispatch<SetStateAction<Article[]>>;
  banners: Banner[]; setBanners: Dispatch<SetStateAction<Banner[]>>;
  team: TeamMember[]; setTeam: Dispatch<SetStateAction<TeamMember[]>>;
  activity: ActivityLog[];
  notifications: Notification[]; setNotifications: Dispatch<SetStateAction<Notification[]>>;
  /** Record an entry in the (demo) activity log. */
  log: (module: string, action: string, description: string) => void;
}

const Ctx = createContext<AdminStore | null>(null);

export function AdminStoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(PRODUCTS);
  const [investors, setInvestors] = useState(INVESTORS);
  const [applications, setApplications] = useState(APPLICATIONS);
  const [stores, setStores] = useState(STORES);
  const [categories, setCategories] = useState(MENU_CATEGORIES);
  const [events, setEvents] = useState(EVENTS);
  const [articles, setArticles] = useState(ARTICLES);
  const [banners, setBanners] = useState(BANNERS);
  const [team, setTeam] = useState(TEAM);
  const [activity, setActivity] = useState(ACTIVITY);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const log = useCallback((module: string, action: string, description: string) => {
    setActivity((prev) => [{ id: uid('act'), admin: CURRENT_ADMIN.name, action, module, description, at: new Date().toISOString() }, ...prev]);
  }, []);

  const value = useMemo<AdminStore>(() => ({
    products, setProducts, investors, setInvestors, applications, setApplications, stores, setStores,
    categories, setCategories, events, setEvents, articles, setArticles, banners, setBanners,
    team, setTeam, activity, notifications, setNotifications, log,
  }), [products, investors, applications, stores, categories, events, articles, banners, team, activity, notifications, log]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdminStore(): AdminStore {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAdminStore must be used inside <AdminStoreProvider>');
  return ctx;
}
