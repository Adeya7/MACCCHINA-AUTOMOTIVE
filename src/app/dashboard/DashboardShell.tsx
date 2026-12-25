
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./dashboard.module.css";

export type DashboardIconName =
  | "overview"
  | "inventory"
  | "enquiries"
  | "passport"
  | "analytics"
  | "settings"
  | "spark"
  | "menu"
  | "chevron"
  | "car"
  | "check"
  | "arrow"
  | "plus"
  | "clock";

const navigationGroups: {
  label: string;
  items: {
    label: string;
    href: string;
    icon: DashboardIconName;
    route?: string;
  }[];
}[] = [
  {
    label: "OVERVIEW",
    items: [
      {
        label: "Overview",
        href: "/dashboard#overview",
        icon: "overview",
        route: "/dashboard",
      },
    ],
  },
  {
    label: "DEALERSHIP",
    items: [
      {
        label: "Vehicle Inventory",
        href: "/dashboard/vehicles",
        icon: "inventory",
        route: "/dashboard/vehicles",
      },
      {
        label: "Customer Enquiries",
        href: "/dashboard#enquiries",
        icon: "enquiries",
      },
      {
        label: "Vehicle Trust Passports",
        href: "/dashboard#passports",
        icon: "passport",
      },
    ],
  },
  {
    label: "INSIGHTS & ADMIN",
    items: [
      {
        label: "Analytics",
        href: "/dashboard#analytics",
        icon: "analytics",
      },
      {
        label: "Settings",
        href: "/dashboard#settings",
        icon: "settings",
      },
    ],
  },
];

export function DashboardIcon({
  name,
  size = 18,
}: {
  name: DashboardIconName;
  size?: number;
}) {
  const paths: Record<DashboardIconName, string> = {
    overview:
      "M3 3h7v7H3z M14 3h7v4h-7z M14 10h7v11h-7z M3 13h7v8H3z",
    inventory:
      "M3 7h18M5 7l1.5 13h11L19 7M9 7V5a3 3 0 0 1 6 0v2",
    enquiries:
      "M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.5a2.5 2.5 0 0 1-1-2z M8 8h8M8 12h5",
    passport:
      "M12 3 19 6v5c0 4.7-3 8.2-7 10-4-1.8-7-5.3-7-10V6z M9 12l2 2 4-4",
    analytics: "M4 19V5M4 19h17M8 15l4-4 3 2 5-7",
    settings:
      "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.8.1l-.2.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.5-1h-.2l-2.9-1.7.1-.2a1.7 1.7 0 0 0-.1-1.8l-.1-.2v-3.4l.2-.1a1.7 1.7 0 0 0 1-1.5v-.2l1.7-2.9.2.1a1.7 1.7 0 0 0 1.8-.1l.2-.1h3.4l.1.2a1.7 1.7 0 0 0 1.5 1h.2l2.9 1.7-.1.2a1.7 1.7 0 0 0 .1 1.8l.1.2v3.4z",
    spark:
      "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
    menu: "M4 7h16M4 12h16M4 17h16",
    chevron: "m7 10 5 5 5-5",
    car:
      "M5 16l-1 2v2h2v-2h12v2h2v-2l-1-2 1-5-2-5H6l-2 5 1 5z M4 11h16M7 15h.01M17 15h.01",
    check: "M5 12l4 4L19 6",
    arrow: "M5 12h14M13 6l6 6-6 6",
    plus: "M12 5v14M5 12h14",
    clock:
      "M12 8v4l2.5 1.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Brand() {
  return (
    <Link
      className={styles.brand}
      href="/"
      aria-label="MACCHINA Automotive home"
    >
      <span className={styles.brandMark}>M</span>
      <span className={styles.brandName}>
        MACCHINA<span>AUTOMOTIVE</span>
      </span>
    </Link>
  );
}

function NavigationLinks({ pathname }: { pathname: string }) {
  return (
    <nav className={styles.navLinks} aria-label="Dashboard navigation">
      {navigationGroups.map((group) => (
        <div className={styles.navGroup} key={group.label}>
          <span className={styles.navCaption}>{group.label}</span>

          {group.items.map((item) => {
            const isActive =
              item.route === "/dashboard"
                ? pathname === "/dashboard"
                : item.route !== undefined &&
                  pathname.startsWith(item.route);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`${styles.navLink} ${
                  isActive ? styles.navLinkActive : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <DashboardIcon name={item.icon} size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function Sidebar({
  pathname,
  dealershipName,
  dealershipLocation,
}: {
  pathname: string;
  dealershipName: string;
  dealershipLocation: string | null;
}) {
  return (
    <aside className={styles.sidebar}>
      <Brand />

      <div className={styles.workspace}>
        <span className={styles.workspaceIcon}>
          {dealershipName.charAt(0).toUpperCase()}
        </span>
        <span>
          <strong>{dealershipName}</strong>
          <small>{dealershipLocation || "DEALERSHIP WORKSPACE"}</small>
        </span>
        <span className={styles.workspaceChevron}>⌄</span>
      </div>

      <NavigationLinks pathname={pathname} />

      <div className={styles.sidebarBottom}>
        <div className={styles.supportCard}>
          <span className={styles.supportIcon}>
            <DashboardIcon name="spark" size={16} />
          </span>
          <strong>Help centre</strong>
          <p>Support tools will appear here when connected.</p>
        </div>

        <div className={styles.sidebarFooter}>
          <span className={styles.onlineDot} />
          Verified dealership workspace
        </div>
      </div>
    </aside>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  return (
    <details className={styles.mobileNavigation}>
      <summary>
        <DashboardIcon name="menu" size={17} />
        <span>Menu</span>
        <DashboardIcon name="chevron" size={15} />
      </summary>
      <NavigationLinks pathname={pathname} />
    </details>
  );
}

function DashboardHeader({
  pathname,
  dealershipName,
  userEmail,
  role,
}: {
  pathname: string;
  dealershipName: string;
  userEmail: string | null;
  role: string;
}) {
  const isVehiclesPage = pathname.startsWith("/dashboard/vehicles");

  const title = isVehiclesPage
    ? "Dealer workspace"
    : "Dealership overview";

  const description = isVehiclesPage
    ? "Manage your dealership inventory and manufacturer catalogue."
    : "Your dealership workspace and management overview.";

  const section = isVehiclesPage
    ? "VEHICLE INVENTORY"
    : "OVERVIEW";

  return (
    <header className={styles.header}>
      <div className={styles.headerTitle}>
        <div className={styles.breadcrumb}>
          {dealershipName} <span>/</span> {section}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className={styles.profile}>
        <div className={styles.profileAvatar}>
          {(userEmail || dealershipName).charAt(0).toUpperCase()}
        </div>
        <span>
          <strong>{userEmail || "Signed-in account"}</strong>
          <small>{role.charAt(0).toUpperCase() + role.slice(1)}</small>
        </span>
      </div>
    </header>
  );
}

export function DashboardShell({
  children,
  dealership,
  user,
  role,
}: {
  children: ReactNode;
  dealership: {
    name: string;
    location: string | null;
  };
  user: {
    email: string | null;
  };
  role: string;
}) {
  const pathname = usePathname();

  return (
    <div
      className={`${styles.dashboard} min-h-screen bg-[#f4f6f9] text-[#10243d]`}
    >
      <Sidebar
        pathname={pathname}
        dealershipName={dealership.name}
        dealershipLocation={dealership.location}
      />

      <div className={styles.mainColumn}>
        <div className={styles.mobileTop}>
          <Brand />
          <MobileNavigation pathname={pathname} />
        </div>

        <div className={styles.content}>
          <DashboardHeader
            pathname={pathname}
            dealershipName={dealership.name}
            userEmail={user.email}
            role={role}
          />
          {children}
        </div>
      </div>
    </div>
  );
}
