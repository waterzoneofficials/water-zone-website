"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const ROUTE_TITLES: Record<string, { title: string; category: string }> = {
  "/dealer": { title: "Dashboard", category: "Overview" },
  "/dealer/dashboard": { title: "Dashboard", category: "Overview" },
  "/dealer/customers": { title: "Customers", category: "Directory" },
  "/dealer/customers/new": { title: "Customer Form", category: "Directory" },
  "/dealer/followups": { title: "Customer Follow-ups", category: "Operations" },
  "/dealer/followups/new": { title: "Follow-up Form", category: "Operations" },
  "/dealer/installations": { title: "Installations Pipeline", category: "Operations" },
  "/dealer/installations/new": { title: "Installation Form", category: "Operations" },
  "/dealer/invoices": { title: "Invoices & Billing", category: "Finance" },
  "/dealer/invoices/new": { title: "Invoice Form", category: "Finance" },
  "/dealer/images": { title: "Media & Product Gallery", category: "Media" },
  "/dealer/images/new": { title: "Upload Image", category: "Media" },
  "/dealer/reports": { title: "Analytics & Reports", category: "Insights" },
  "/dealer/settings": { title: "System Settings", category: "Configuration" },
  "/dealer/profile": { title: "Franchise Profile", category: "Configuration" },
  "/dealer/login": { title: "Dealer Authentication", category: "Portal Access" },
};

export default function DealerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // Sidebar toggle for mobile & collapse
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Client-side authentication check without dropping children during SSR/PPR
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("wz_dealer_auth");
      if (stored !== "true" && pathname !== "/dealer/login") {
        router.push("/dealer/login");
      }
    } catch {
      // ignore
    }
  }, [pathname, router]);

  // Handle Logout -> Direct redirect to login page
  function handleLogout() {
    try {
      sessionStorage.removeItem("wz_dealer_auth");
    } catch {
      // ignore
    }
    window.location.href = "/dealer/login";
  }

  // If on /dealer/login route, render the login page directly (always renders children)
  if (pathname === "/dealer/login") {
    return <>{children}</>;
  }

  // ══════════════════════════════════════════════════════════
  // VIEW: ADMIN PANEL (ALWAYS RENDERS CHILDREN FOR STATIC VALIDATION)
  // ══════════════════════════════════════════════════════════
  const currentRouteInfo = ROUTE_TITLES[pathname] || {
    title: pathname.replace("/dealer/", "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Dashboard",
    category: "Operations",
  };

  const SIDEBAR_NAV = [
    { name: "Dashboard", path: "/dealer/dashboard", icon: "dashboard" },
    { name: "Customers", path: "/dealer/customers", icon: "group" },
    { name: "Follow-ups", path: "/dealer/followups", icon: "phone_in_talk" },
    { name: "Installations", path: "/dealer/installations", icon: "engineering" },
    { name: "Invoices", path: "/dealer/invoices", icon: "receipt_long" },
    { name: "Images", path: "/dealer/images", icon: "photo_library" },
    { name: "Reports", path: "/dealer/reports", icon: "analytics" },
    { name: "Settings", path: "/dealer/settings", icon: "settings" },
  ];

  return (
    <div className="h-dvh w-full overflow-hidden bg-[#f4f7fa] flex font-sans selection:bg-primary-blue selection:text-white">
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════
          SIDEBAR: INDEPENDENT OVERFLOW & OVERSCROLL-CONTAIN
          ═══════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-[#1a2234] transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col select-none shrink-0 h-full overflow-hidden ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
          } ${isCollapsed ? "w-[88px]" : "w-[260px]"}`}
      >
        {/* Brand Header */}
        <div
          className={`flex h-[74px] shrink-0 items-center border-b border-white/5 transition-all duration-300 ${isCollapsed ? "justify-center px-0" : "px-6"
            }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 object-contain shrink-0 rounded-lg bg-white p-0.5 shadow-xs flex items-center justify-center">
              <img
                src="/water-zone.png"
                alt="Water Zone Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div
              className={`flex flex-col whitespace-nowrap transition-all duration-300 ${isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
                }`}
            >
              <span className="text-[15px] font-semibold text-white leading-tight">
                Water Zone
              </span>
              <span className="text-[12px] text-gray-400">Admin Panel</span>
            </div>
          </div>
        </div>

        {/* Navigation Items (overscroll-contain prevents scroll chaining to outlet body) */}
        <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-3 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10">
          {SIDEBAR_NAV.map((item) => {
            const isActive =
              (item.path === "/dealer/dashboard" &&
                (pathname === "/dealer" || pathname === "/dealer/dashboard")) ||
              (item.path !== "/dealer/dashboard" &&
                pathname.startsWith(item.path));

            return (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsMobileOpen(false)}
                title={isCollapsed ? item.name : undefined}
                className={`group flex items-center rounded-xl text-[14px] font-medium transition-all duration-200 overflow-hidden ${isCollapsed ? "justify-center px-0 py-3" : "px-4 py-3 gap-4"
                  } ${isActive
                    ? "bg-primary-blue text-white shadow-md shadow-blue-600/20"
                    : "text-[#8a94a6] hover:bg-white/5 hover:text-gray-200"
                  }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] shrink-0 ${isActive ? "text-white" : "text-[#8a94a6] group-hover:text-gray-200"
                    }`}
                >
                  {item.icon}
                </span>
                <span
                  className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
                    }`}
                >
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-3 mb-2 border-t border-white/5 shrink-0">
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`w-full group flex items-center rounded-xl text-[14px] font-medium text-[#8a94a6] hover:bg-white/5 hover:text-gray-200 transition-all duration-200 overflow-hidden cursor-pointer ${isCollapsed ? "justify-center px-0 py-3" : "px-4 py-3 gap-4"
              }`}
          >
            <span className="material-symbols-outlined text-[20px] shrink-0 text-[#8a94a6] group-hover:text-gray-200">
              logout
            </span>
            <span
              className={`whitespace-nowrap transition-all duration-300 ${isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100 w-auto"
                }`}
            >
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════
          MAIN OUTLET: INDEPENDENT OVERFLOW & OVERSCROLL-CONTAIN
          ═══════════════════════════════════════════ */}
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-[74px] shrink-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/95 backdrop-blur-md px-4 sm:px-6 shadow-xs">
          {/* Left: Mobile Toggle & Page Title */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 pr-2">
            <button
              type="button"
              className="p-2 -ml-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors lg:hidden cursor-pointer shrink-0"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <span className="material-symbols-outlined text-xl">menu</span>
            </button>

            <button
              type="button"
              className="hidden lg:flex p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200 border border-slate-200/60 cursor-pointer shrink-0"
              onClick={() => setIsCollapsed(!isCollapsed)}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isCollapsed ? "menu_open" : "menu"}
              </span>
            </button>

            <div className="flex flex-col min-w-0">
              <span className="hidden sm:inline-block text-[11px] font-medium text-slate-400 truncate">
                {currentRouteInfo.category}
              </span>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight truncate">
                {currentRouteInfo.title}
              </h1>
            </div>
          </div>

          {/* Right: Live Sync, Website Link & Profile */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Live Sync Active Badge */}
            <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-[11px] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Live Sync Active</span>
            </div>

            {/* Public Website Button */}
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-primary-blue text-primary-blue hover:text-white border border-blue-200 text-xs font-semibold transition-all shadow-2xs"
            >
              <span className="material-symbols-outlined text-sm">language</span>
              <span>Website</span>
            </Link>

            {/* Notification Bell */}
            <button
              type="button"
              className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Notifications"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            {/* User Profile Chip */}
            <div className="flex items-center gap-3 pl-2 sm:pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                WZ
              </div>
              <div className="hidden md:flex flex-col text-left leading-tight">
                <span className="text-[13px] font-bold text-slate-900">Tatabad Dealer</span>
                <span className="text-[11px] text-slate-400">Coimbatore Hub</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Outlet Body: Independent Scroll with overscroll-contain */}
        <main className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// ENHANCED DEALER LOGIN VIEW COMPONENT
// ══════════════════════════════════════════════════════════
export function DealerLoginView({ onSuccess }: { onSuccess?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setLoginError("");

    setTimeout(() => {
      if (
        (email.toLowerCase().includes("dealer") ||
          email.toLowerCase().includes("admin")) &&
        password.length >= 4
      ) {
        if (onSuccess) {
          onSuccess();
        } else {
          try {
            sessionStorage.setItem("wz_dealer_auth", "true");
          } catch {
            // ignore
          }
          window.location.href = "/dealer/dashboard";
        }
      } else {
        setLoginError("Invalid credentials. Please use dealer@waterzone.in with password 'dealer123'");
        setIsSubmitting(false);
      }
    }, 400);
  }

  function handleQuickDemoLogin() {
    setEmail("dealer@waterzone.in");
    setPassword("dealer123");
    if (onSuccess) {
      onSuccess();
    } else {
      try {
        sessionStorage.setItem("wz_dealer_auth", "true");
      } catch {
        // ignore
      }
      window.location.href = "/dealer/dashboard";
    }
  }

  return (
    <div className="min-h-screen bg-[#F0F5FA] flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-primary-blue selection:text-white">
      {/* Liquid Water Waves SVGs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-[32vh] min-h-[220px] text-blue-500/10"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
          fill="currentColor"
        >
          <path d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,197.3C960,213,1056,203,1152,176C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
        </svg>

        <svg
          className="absolute bottom-0 w-full h-[24vh] min-h-[180px] text-blue-600/15"
          preserveAspectRatio="none"
          viewBox="0 0 1440 320"
          fill="currentColor"
        >
          <path d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,202.7C840,203,960,181,1080,154.7C1200,128,1320,96,1380,80L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" />
        </svg>

        <div className="absolute top-[15%] left-[10%] w-72 h-72 bg-blue-300/40 rounded-full blur-[80px]" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-400/25 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] right-[25%] w-48 h-48 bg-white/70 rounded-full blur-[50px]" />
      </div>

      {/* Central Glassmorphism Login Card */}
      <div className="w-full max-w-[460px] z-10 flex flex-col items-center">
        <div className="w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] border border-white p-6 sm:p-10 transition-all">
          {/* Logo & Branding */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/15 mb-3 group hover:scale-105 transition-transform duration-300 p-2.5 border border-slate-100">
              <img
                src="/water-zone.png"
                alt="Water Zone Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Water Zone
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
              Admin Portal &amp; Service Management
            </p>
          </div>

          {/* Error Message */}
          {loginError && (
            <div className="mb-4 p-3 text-xs sm:text-sm font-medium text-rose-600 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-blue text-slate-400">
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-primary-blue transition-all"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Password</label>
                <a href="#" className="text-xs text-primary-blue font-bold hover:underline transition-colors">
                  Forgot password?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-blue text-slate-400">
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-11 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-primary-blue transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-primary-blue focus:ring-blue-500"
                />
                <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">
                  Remember this device
                </span>
              </label>
            </div>

            {/* Submit Button with Shimmer Animation */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full relative group bg-primary-blue hover:bg-blue-700 text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-600/35 hover:-translate-y-0.5 flex items-center justify-center gap-2 overflow-hidden cursor-pointer disabled:opacity-75"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </>
                )}
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite] z-0" />
            </button>

            {/* Instant Demo Login Helper */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-[12px] font-semibold transition-all border border-slate-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm text-primary-blue">bolt</span>
                <span>Instant 1-Click Demo Login</span>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Back Link */}
        <div className="mt-6 text-center text-xs text-slate-500 flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-primary-blue hover:underline font-semibold"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
