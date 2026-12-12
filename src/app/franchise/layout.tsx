"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "../dealer-franchise.css";
import {
  clearFranchiseSession,
  isFranchiseAuthenticated,
  setFranchiseSession,
} from "./franchiseStorage";

const ROUTE_TITLES: Record<string, { title: string; category: string }> = {
  "/franchise": { title: "Dashboard", category: "Franchise Overview" },
  "/franchise/dashboard": { title: "Dashboard", category: "Franchise Overview" },
  "/franchise/customers": { title: "Customers", category: "Directory" },
  "/franchise/customers/new": { title: "Customer Form", category: "Directory" },
  "/franchise/followups": {
    title: "Customer Follow-ups",
    category: "Operations",
  },
  "/franchise/followups/new": { title: "Follow-up Form", category: "Operations" },
  "/franchise/installations": {
    title: "Installations Pipeline",
    category: "Operations",
  },
  "/franchise/installations/new": {
    title: "Installation Form",
    category: "Operations",
  },
  "/franchise/invoices": { title: "Invoices & Billing", category: "Finance" },
  "/franchise/invoices/new": { title: "Invoice Form", category: "Finance" },
  "/franchise/purchase-history": {
    title: "Purchase History",
    category: "Admin Procurement",
  },
  "/franchise/images": { title: "Media & Product Gallery", category: "Media" },
  "/franchise/images/new": { title: "Upload Image", category: "Media" },
  "/franchise/reports": { title: "Analytics & Reports", category: "Insights" },
  "/franchise/settings": {
    title: "Profile Settings",
    category: "Configuration",
  },
  "/franchise/profile": {
    title: "Franchise Profile",
    category: "Configuration",
  },
  "/franchise/login": {
    title: "Franchise Authentication",
    category: "Portal Access",
  },
};

const SIDEBAR_NAV = [
  { name: "Dashboard", path: "/franchise/dashboard", icon: "dashboard" },
  { name: "Customers", path: "/franchise/customers", icon: "group" },
  { name: "Follow-ups", path: "/franchise/followups", icon: "phone_in_talk" },
  {
    name: "Installations",
    path: "/franchise/installations",
    icon: "engineering",
  },
  { name: "Invoices", path: "/franchise/invoices", icon: "receipt_long" },
  {
    name: "Purchase History",
    path: "/franchise/purchase-history",
    icon: "shopping_bag",
  },
  { name: "Images", path: "/franchise/images", icon: "photo_library" },
  { name: "Reports", path: "/franchise/reports", icon: "analytics" },
  { name: "Settings", path: "/franchise/settings", icon: "settings" },
];

export default function FranchiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Role-based client authentication guard strictly scoped to the Franchise role
  useEffect(() => {
    if (pathname === "/franchise/login") return;
    if (!isFranchiseAuthenticated()) {
      router.replace("/franchise/login");
    }
  }, [pathname, router]);

  function handleLogout() {
    clearFranchiseSession();
    window.location.href = "/franchise/login";
  }

  // Login route renders standalone without admin chrome
  if (pathname === "/franchise/login") {
    return <>{children}</>;
  }

  const currentRouteInfo = ROUTE_TITLES[pathname] || {
    title:
      pathname
        .replace("/franchise/", "")
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()) || "Dashboard",
    category: "Franchise Operations",
  };

  return (
    <div className="df-shell">
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="df-mobile-backdrop"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Franchise Sidebar matching Dealer UI Architecture */}
      <aside
        className={`df-sidebar ${isMobileOpen ? "df-sidebar-open" : ""} ${isCollapsed ? "df-sidebar-collapsed" : ""
          }`}
      >
        {/* Brand Header */}
        <div
          className={`df-sidebar-brand ${isCollapsed ? "df-sidebar-brand-center" : ""
            }`}
        >
          <div className="df-brand-inner">
            <div className="df-brand-logo-wrap">
              <img
                src="/water-zone.png"
                alt="Water Zone Logo"
                className="df-brand-logo-img"
              />
            </div>
            <div
              className={`df-brand-text ${isCollapsed ? "df-brand-text-hidden" : ""
                }`}
            >
              <span className="df-brand-title">Water Zone</span>
              <span className="df-brand-role">Franchise Panel</span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="df-sidebar-nav">
          {SIDEBAR_NAV.map((item) => {
            const isActive =
              (item.path === "/franchise/dashboard" &&
                (pathname === "/franchise" ||
                  pathname === "/franchise/dashboard")) ||
              (item.path !== "/franchise/dashboard" &&
                pathname.startsWith(item.path));

            return (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsMobileOpen(false)}
                title={isCollapsed ? item.name : undefined}
                className={`df-nav-link ${isCollapsed ? "df-nav-link-collapsed" : ""
                  } ${isActive ? "df-nav-link-active" : ""}`}
              >
                <span className="material-symbols-outlined df-nav-icon">
                  {item.icon}
                </span>
                <span
                  className={`df-nav-label ${isCollapsed ? "df-nav-label-hidden" : ""
                    }`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="df-sidebar-footer">
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`df-logout-btn ${isCollapsed ? "df-logout-btn-collapsed" : ""
              }`}
          >
            <span className="material-symbols-outlined df-nav-icon">
              logout
            </span>
            <span
              className={`df-nav-label ${isCollapsed ? "df-nav-label-hidden" : ""
                }`}
            >
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="df-main">
        {/* Top Header Bar */}
        <header className="df-topbar">
          <div className="df-topbar-left">
            <button
              type="button"
              className="df-menu-btn"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <span className="material-symbols-outlined df-ic-20">menu</span>
            </button>

            <button
              type="button"
              className="df-collapse-btn"
              onClick={() => setIsCollapsed(!isCollapsed)}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <span className="material-symbols-outlined df-ic-18">
                {isCollapsed ? "menu_open" : "menu"}
              </span>
            </button>

            <div className="df-title-group">
              <span className="df-route-cat">{currentRouteInfo.category}</span>
              <h1 className="df-route-title">{currentRouteInfo.title}</h1>
            </div>
          </div>

          <div className="df-topbar-right">
            {/* Live Sync Active Badge */}
            <div className="df-sync-badge">
              <span className="df-sync-dot-wrap">
                <span className="df-sync-ping" />
                <span className="df-sync-dot" />
              </span>
              <span>Franchise Sync Active</span>
            </div>

            {/* Public Website Button */}
            <Link href="/" className="df-btn-outline df-btn-site">
              <span className="material-symbols-outlined df-ic-15">
                language
              </span>
              <span>Website</span>
            </Link>

            {/* Notification Bell */}
            <button
              type="button"
              className="df-bell-btn"
              title="Notifications"
            >
              <span className="material-symbols-outlined df-ic-20">
                notifications
              </span>
              <span className="df-bell-dot" />
            </button>

            {/* Franchise Role Profile Chip */}
            <div className="df-profile-chip">
              <div className="df-profile-avatar df-profile-avatar-franchise">
                FR
              </div>
              <div className="df-profile-info">
                <span className="df-profile-name">RS Puram Franchise</span>
                <span className="df-profile-sub">Franchise Partner</span>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Outlet */}
        <main className="df-main-scroll">{children}</main>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// FRANCHISE LOGIN VIEW COMPONENT (ROLE-ISOLATED AUTH FLOW)
// ══════════════════════════════════════════════════════════
export function FranchiseLoginView({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function completeFranchiseLogin(loginEmail: string) {
    if (onSuccess) {
      onSuccess();
    } else {
      setFranchiseSession(loginEmail);
      window.location.href = "/franchise/dashboard";
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setLoginError("");

    setTimeout(() => {
      const normalized = email.trim().toLowerCase();
      if (normalized.includes("dealer")) {
        setLoginError(
          "Dealer accounts belong to the Dealer Admin Portal. Please use franchise@waterzone.in or switch to Dealer Login."
        );
        setIsSubmitting(false);
        return;
      }

      if (normalized.includes("franchise") && password.length >= 4) {
        completeFranchiseLogin(normalized);
      } else {
        setLoginError(
          "Invalid Franchise credentials. Use franchise@waterzone.in with password 'franchise123'."
        );
        setIsSubmitting(false);
      }
    }, 350);
  }

  function handleQuickDemoLogin() {
    setEmail("franchise@waterzone.in");
    setPassword("franchise123");
    completeFranchiseLogin("franchise@waterzone.in");
  }

  return (
    <div className="df-login-screen">
      {/* Liquid Water Waves SVGs matching Dealer Login Aesthetic */}
      <div className="df-login-bg">
        <svg
          className="df-wave-1"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
          fill="currentColor"
        >
          <path d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,197.3C960,213,1056,203,1152,176C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
        </svg>

        <svg
          className="df-wave-2"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
          fill="currentColor"
        >
          <path d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,202.7C840,203,960,181,1080,154.7C1200,128,1320,96,1380,80L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" />
        </svg>

        <div className="df-blob-1" />
        <div className="df-blob-2" />
        <div className="df-blob-3" />
      </div>

      <div className="df-login-container">
        <div className="df-login-card">
          {/* Logo & Role Badge */}
          <div className="df-login-header">
            <div className="df-login-logo-box">
              <img
                src="/water-zone.png"
                alt="Water Zone Logo"
                className="df-login-logo-img"
              />
            </div>
            <h1 className="df-login-title">Franchise Partner Access</h1>
          </div>

          {loginError && (
            <div className="df-login-error">
              <span className="df-login-error-dot" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="df-login-form">
            <div className="df-login-field">
              <label className="df-login-label">Franchise Email Address</label>
              <div className="df-login-input-wrap">
                <div className="df-login-input-icon">
                  <span className="material-symbols-outlined df-ic-18">
                    mail
                  </span>
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="df-login-input"
                  placeholder="franchise@waterzone.in"
                />
              </div>
            </div>

            <div className="df-login-field">
              <div className="df-login-label-row">
                <label className="df-login-label">Password</label>
                <span className="df-login-role-hint">Role: Franchise</span>
              </div>
              <div className="df-login-input-wrap">
                <div className="df-login-input-icon">
                  <span className="material-symbols-outlined df-ic-18">
                    lock
                  </span>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="df-login-input df-login-input-pwd"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="df-login-eye-btn"
                >
                  <span className="material-symbols-outlined df-ic-18">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <div className="df-login-remember-row">
              <label className="df-login-remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="df-login-checkbox"
                />
                <span>Remember this device</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="df-btn-primary df-login-submit-btn"
            >
              <span className="df-login-submit-inner">
                {isSubmitting ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Sign In to Franchise Portal</span>
                    <span className="material-symbols-outlined df-login-arrow-icon">
                      arrow_forward
                    </span>
                  </>
                )}
              </span>
              <span className="df-login-shimmer" />
            </button>

            <div className="df-login-demo-wrap">
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="df-btn-outline df-login-demo-btn"
              >
                <span className="material-symbols-outlined df-ic-15 df-ic-primary">
                  bolt
                </span>
                <span>Instant 1-Click Franchise Demo Login</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Links */}
        <div className="df-login-footer">
          <Link href="/" className="df-login-footer-link">
            <span className="material-symbols-outlined df-ic-15">
              arrow_back
            </span>
            <span>Back to Public Website</span>
          </Link>
          <span className="df-login-footer-sep">•</span>
          <Link href="/dealer/login" className="df-login-footer-alt">
            <span className="material-symbols-outlined df-ic-15">
              storefront
            </span>
            <span>Dealer Admin Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
