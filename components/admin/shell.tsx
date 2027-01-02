"use client";

import {
  Activity,
  ArrowUpRight,
  ChartNoAxesColumn,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Package,
  Search,
  Settings,
  Shirt,
  Tag,
  UserRound,
  UsersRound,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Drawer } from "@/components/ui/overlays";
import { Skeleton } from "@/components/ui/states";
import { Wordmark } from "@/components/ui/wordmark";
import { CATALOGUE, useMessages, useOrders } from "@/lib/admin/data";
import {
  ROLES,
  initials,
  sessionStore,
  settingsStore,
  useCan,
  useStaff,
  type Permission,
  type StaffMember,
} from "@/lib/admin/staff";
import { useAllProducts } from "@/lib/catalogue";
import { useHydrated } from "@/lib/persistent-store";
import { GlobalSearch } from "./global-search";
import { StaffSignIn } from "./staff-sign-in";

type Item = { href: string; label: string; icon: LucideIcon; need?: Permission; badge?: "orders" | "messages" | "stock" };

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Today",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/orders", label: "Orders", icon: Package, need: "orders.view", badge: "orders" },
      { href: "/admin/messages", label: "Messages", icon: Mail, need: "messages.reply", badge: "messages" },
    ],
  },
  {
    title: "Collection",
    items: [
      { href: "/admin/products", label: "Products", icon: Shirt, need: "products.edit" },
      { href: "/admin/stock", label: "Stock", icon: Warehouse, need: "stock.adjust", badge: "stock" },
      { href: "/admin/promotions", label: "Promotions", icon: Tag, need: "promos.manage" },
    ],
  },
  {
    title: "House",
    items: [
      { href: "/admin/clients", label: "Clients", icon: UserRound, need: "customers.view" },
      { href: "/admin/reports", label: "Reports", icon: ChartNoAxesColumn, need: "reports.view" },
      { href: "/admin/team", label: "Team and roles", icon: UsersRound, need: "team.manage" },
      { href: "/admin/activity", label: "Activity", icon: Activity, need: "reports.view" },
      { href: "/admin/settings", label: "Settings", icon: Settings, need: "settings.manage" },
    ],
  },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const staff = useStaff();
  if (!hydrated) {
    return (
      <main id="main" aria-busy className="p-10">
        <Skeleton className="h-12 max-w-xs" />
        <Skeleton className="mt-8 h-96" />
      </main>
    );
  }
  return staff ? <Frame staff={staff}>{children}</Frame> : <StaffSignIn />;
}

function Frame({ staff, children }: { staff: StaffMember; children: ReactNode }) {
  const pathname = usePathname();
  const [searching, setSearching] = useState(false);
  // Remembering the page it was opened on closes the menu on navigation.
  const [menuPath, setMenuPath] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[15.5rem_minmax(0,1fr)] print:block">
      <aside className="sticky top-0 hidden h-svh flex-col bg-ink text-ivory lg:flex print:hidden">
        <Sidebar staff={staff} onSearch={() => setSearching(true)} />
      </aside>

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-ink px-2 text-ivory lg:hidden print:hidden">
        <button type="button" aria-label="Open menu" onClick={() => setMenuPath(pathname)} className="grid size-12 place-items-center">
          <Menu className="size-5 stroke-[1.25]" />
        </button>
        <Link href="/admin" aria-label="Overview">
          <Wordmark className="text-lg" />
        </Link>
        <button type="button" aria-label="Search" onClick={() => setSearching(true)} className="grid size-12 place-items-center">
          <Search className="size-5 stroke-[1.25]" />
        </button>
      </header>
      <Drawer
        side="left"
        title="Menu"
        hideHeader
        open={menuPath === pathname}
        onOpenChange={(open) => setMenuPath(open ? pathname : null)}
        className="max-w-72 bg-ink text-ivory"
      >
        <Sidebar
          staff={staff}
          onNavigate={() => setMenuPath(null)}
          onSearch={() => {
            setMenuPath(null);
            setSearching(true);
          }}
        />
      </Drawer>

      <main id="main" className="min-w-0">
        {children}
      </main>
      <GlobalSearch open={searching} onOpenChange={setSearching} />
    </div>
  );
}

function Sidebar({
  staff,
  onSearch,
  onNavigate,
}: {
  staff: StaffMember;
  onSearch: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const can = useCan();
  const { lowStock } = settingsStore.use();
  const orders = useOrders();
  const messages = useMessages();
  const products = useAllProducts(CATALOGUE);
  const badges = {
    orders: orders.filter((o) => o.status === "Confirmed").length,
    messages: messages.filter((m) => !m.read).length,
    stock: products.filter((p) => !p.hidden && p.stock <= lowStock).length,
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Link href="/admin" onClick={onNavigate} className="px-6 pb-6 pt-7">
        <Wordmark className="text-xl" />
      </Link>
      <button
        type="button"
        onClick={onSearch}
        className="mx-4 mb-4 flex h-10 items-center gap-3 border border-ivory/20 px-3 text-sm text-beige transition-colors duration-300 hover:border-ivory/50 hover:text-ivory"
      >
        <Search aria-hidden className="size-4 stroke-[1.5]" /> Search
        <kbd className="ml-auto font-sans text-xs text-beige/80">Ctrl K</kbd>
      </button>

      <nav aria-label="Admin" className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-3 pb-6">
        {GROUPS.map((group) => {
          const items = group.items.filter((item) => !item.need || can(item.need));
          if (items.length === 0) return null;
          return (
            <div key={group.title}>
              <p className="px-3 pb-1.5 font-serif text-sm italic text-beige/80">{group.title}</p>
              <ul>
                {items.map(({ href, label, icon: Icon, badge }) => {
                  const current = href === "/admin" ? pathname === href : pathname.startsWith(href);
                  const count = badge ? badges[badge] : 0;
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={onNavigate}
                        aria-current={current ? "page" : undefined}
                        className="flex h-10 items-center gap-3 px-3 text-sm text-beige transition-colors duration-300 hover:text-ivory aria-[current=page]:bg-ivory aria-[current=page]:text-ink"
                      >
                        <Icon aria-hidden className="size-4 stroke-[1.5]" />
                        {label}
                        {count > 0 && (
                          <span className="ml-auto tabular-nums">
                            {count}
                            <span className="sr-only"> need attention</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-ivory/15 p-4">
        <div className="flex items-center gap-3 px-2">
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-beige text-xs font-medium text-ink">
            {initials(staff.name)}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm">{staff.name}</span>
            <span className="mt-0.5 block text-xs text-beige">{ROLES[staff.role].name}</span>
          </span>
          <button
            type="button"
            aria-label="Sign out"
            title="Sign out"
            onClick={() => sessionStore.set(null)}
            className="grid size-9 place-items-center text-beige transition-colors hover:text-ivory"
          >
            <LogOut className="size-4 stroke-[1.5]" />
          </button>
        </div>
        <Link href="/" className="mt-3 flex items-center gap-2 px-2 py-1 text-sm text-beige transition-colors hover:text-ivory">
          View the shop <ArrowUpRight aria-hidden className="size-4 stroke-[1.5]" />
        </Link>
      </div>
    </div>
  );
}
