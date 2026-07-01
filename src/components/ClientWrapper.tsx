"use client";

import React, { useState } from "react";
import { StateProvider, useAppState, UserRole } from "@/context/StateContext";
import { useRouter, usePathname } from "next/navigation";
import { 
  ShieldAlert, 
  Users, 
  User, 
  Settings, 
  Activity, 
  Terminal,
  LogOut,
  Bell,
  Building,
  Menu,
  X,
  Moon,
  Sun,
  ChevronDown
} from "lucide-react";

// ============================================================
// PORTAL SWITCHER FLOAT BUTTON
// ============================================================
const PortalSwitcherControl = () => {
  const { role, setRole, theme, setTheme, auditLogs } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    setIsOpen(false);
    if (newRole === "patient") router.push("/patient/dashboard");
    else if (newRole === "doctor") router.push("/doctor/dashboard");
    else if (newRole === "admin") router.push("/admin/dashboard");
  };

  const getRoleIcon = (r: UserRole) => {
    switch (r) {
      case "patient": return <User className="w-3.5 h-3.5 text-emerald-300" />;
      case "doctor":  return <Activity className="w-3.5 h-3.5 text-sky-300" />;
      case "admin":   return <Settings className="w-3.5 h-3.5 text-purple-300" />;
    }
  };

  return (
    <div className="sandbox-float flex flex-col items-end gap-3 font-sans">
      {/* Logs Overlay Panel */}
      {showLogs && (
        <div className="w-[calc(100vw-2rem)] max-w-sm max-h-80 glass-panel rounded-2xl shadow-2xl p-4 border border-card-border overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-card-border">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-teal-500" />
              <h3 className="font-semibold text-xs uppercase tracking-wider text-teal-600 dark:text-teal-400">HIPAA Audit Logs</h3>
            </div>
            <button 
              onClick={() => setShowLogs(false)} 
              className="text-xs font-semibold px-2 py-1 rounded bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 btn-sm"
            >
              Close
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {auditLogs.slice(0, 15).map((log) => (
              <div key={log.id} className="text-[10px] bg-slate-900/5 dark:bg-slate-100/5 p-2 rounded border border-card-border/50">
                <div className="flex justify-between font-medium">
                  <span className="text-teal-600 dark:text-teal-400 font-semibold truncate max-w-[60%]">{log.action}</span>
                  <span className="opacity-60">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="mt-0.5 text-foreground leading-relaxed line-clamp-2">{log.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Switcher Menu */}
      {isOpen && (
        <div className="w-60 glass-panel rounded-2xl shadow-2xl p-4 border border-card-border space-y-4 animate-in slide-in-from-bottom-5 fade-in duration-200">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinic OS Sandbox</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Toggle workspaces to explore</p>
          </div>

          <div className="space-y-1">
            {[
              { role: "patient" as UserRole, label: "Patient Dashboard", badge: "Sarah", color: "emerald", icon: User },
              { role: "doctor" as UserRole, label: "Dermatologist", badge: "Dr. Emily", color: "sky", icon: Activity },
              { role: "admin" as UserRole, label: "Clinic Admin", badge: "Admin", color: "purple", icon: Settings },
            ].map((item) => (
              <button
                key={item.role}
                onClick={() => handleRoleChange(item.role)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-medium transition-all ${
                  role === item.role 
                    ? `bg-${item.color}-500/10 text-${item.color}-600 dark:text-${item.color}-400 border border-${item.color}-500/30` 
                    : "hover:bg-slate-500/5 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2">
                  <item.icon className={`w-4 h-4 text-${item.color}-500`} />
                  <span>{item.label}</span>
                </div>
                <span className={`text-[9px] bg-${item.color}-500/10 text-${item.color}-600 px-1.5 py-0.5 rounded-full font-mono btn-sm`}>{item.badge}</span>
              </button>
            ))}
          </div>

          <div className="h-px bg-card-border" />

          <div className="flex justify-between items-center gap-2 text-xs">
            <button
              onClick={() => setShowLogs(!showLogs)}
              className="flex items-center gap-1.5 hover:text-teal-500 transition-all font-medium py-2 px-2 rounded-lg bg-teal-500/5 btn-sm"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>HIPAA Logs</span>
            </button>

            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2 rounded-lg hover:bg-slate-500/10 transition-all text-slate-500 btn-sm"
              title="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-yellow-500" />}
            </button>

            {pathname !== "/" && (
              <button
                onClick={() => router.push("/")}
                className="p-2 rounded-lg hover:bg-rose-500/10 text-rose-500 transition-all btn-sm"
                title="Landing Page"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Float Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-brand-teal to-brand-emerald text-white font-medium text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all outline-none border border-emerald-400/20"
      >
        <div className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-100" />
        </div>
        {getRoleIcon(role)}
        <span className="capitalize hidden sm:inline">{role} Sandbox</span>
        <span className="capitalize sm:hidden">OS</span>
      </button>
    </div>
  );
};

// ============================================================
// HEADER + MOBILE HAMBURGER NAV
// ============================================================
const Header = () => {
  const { role, familyProfiles, activeProfileId, setActiveProfileId } = useAppState();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const currentProfile = familyProfiles.find(p => p.id === activeProfileId) || familyProfiles[0];

  const navLinks = [
    { label: "Public Portal", href: "/", activePattern: (p: string) => p === "/" },
    { label: "Patient Space", href: "/patient/dashboard", activePattern: (p: string) => p.startsWith("/patient"), color: "emerald" },
    { label: "Clinician", href: "/doctor/dashboard", activePattern: (p: string) => p.startsWith("/doctor"), color: "sky" },
    { label: "Admin Console", href: "/admin/dashboard", activePattern: (p: string) => p.startsWith("/admin"), color: "purple" },
  ];

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-40 w-full border-b border-card-border glass-panel font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Logo + Desktop Nav */}
          <div className="flex items-center gap-6 min-w-0">
            {/* Logo */}
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2.5 cursor-pointer hover:opacity-95 shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-teal to-brand-emerald flex items-center justify-center text-white shadow-md shadow-brand-teal/20">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-base bg-clip-text text-transparent bg-gradient-to-r from-foreground to-slate-500">DermaFlow</span>
                <span className="text-[9px] font-bold text-brand-emerald uppercase tracking-wider block -mt-1 font-mono">CLINIC OS</span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 min-w-0">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => router.push(link.href)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    link.activePattern(pathname)
                      ? `bg-${link.color || "slate"}-500/10 text-${link.color || "slate"}-600 dark:text-${link.color || "slate"}-400 font-bold`
                      : "text-slate-500 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right: User Badge + Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Notification bell */}
            <button className="p-2 text-slate-400 hover:text-foreground rounded-full hover:bg-slate-500/5 relative btn-sm">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            <div className="hidden sm:block h-6 w-px bg-card-border" />

            {/* Patient avatar + profile selector */}
            {role === "patient" && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0">
                  {currentProfile.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold leading-tight truncate max-w-[100px]">{currentProfile.name.split(" (")[0]}</p>
                  <p className="text-[9px] text-slate-400 font-medium">Family: {currentProfile.relation}</p>
                </div>
                <select
                  value={activeProfileId}
                  onChange={(e) => setActiveProfileId(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2 py-1.5 text-[11px] font-bold focus:outline-none cursor-pointer btn-sm text-foreground max-w-[110px]"
                >
                  {familyProfiles.map((p) => (
                    <option key={p.id} value={p.id}>{p.relation}</option>
                  ))}
                </select>
              </div>
            )}

            {role === "doctor" && (
              <div className="flex items-center gap-2">
                <img 
                  src="https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=120" 
                  alt="Dr. Emily Jenkins"
                  className="w-8 h-8 rounded-full object-cover border border-sky-400/30 shrink-0"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold">Dr. Emily Jenkins</p>
                  <p className="text-[10px] text-sky-500 font-semibold">Dermatologist</p>
                </div>
              </div>
            )}

            {role === "admin" && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-600 flex items-center justify-center font-bold text-xs shrink-0">AD</div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold">Administrator</p>
                  <p className="text-[10px] text-purple-500 font-semibold">Clinic Branch</p>
                </div>
              </div>
            )}

            {/* Hamburger – mobile only */}
            <button
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-500/10 text-foreground btn-sm"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer Overlay */}
      {mobileNavOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden
        />
      )}

      {/* Mobile Nav Drawer */}
      <div className={`mobile-nav-drawer ${mobileNavOpen ? "open" : ""}`}>
        <div className="flex items-center justify-between p-4 border-b border-card-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-teal to-brand-emerald flex items-center justify-center text-white">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-foreground">DermaFlow</span>
              <span className="text-[8px] text-brand-emerald block font-mono uppercase">CLINIC OS</span>
            </div>
          </div>
          <button
            onClick={() => setMobileNavOpen(false)}
            className="p-2 rounded-lg hover:bg-slate-500/10 text-foreground btn-sm"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1 flex-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => { router.push(link.href); setMobileNavOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-left ${
                link.activePattern(pathname)
                  ? `bg-${link.color || "slate"}-500/10 text-${link.color || "slate"}-600`
                  : "text-slate-600 hover:bg-slate-500/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Profile info at bottom of drawer */}
        <div className="p-4 border-t border-card-border">
          {role === "patient" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center font-bold text-sm">
                  {currentProfile.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-bold">{currentProfile.name.split(" (")[0]}</p>
                  <p className="text-xs text-slate-400">Family · {currentProfile.relation}</p>
                </div>
              </div>
              <select
                value={activeProfileId}
                onChange={(e) => setActiveProfileId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none cursor-pointer text-foreground"
              >
                {familyProfiles.map((p) => (
                  <option key={p.id} value={p.id}>Switch to {p.relation}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ============================================================
// FOOTER
// ============================================================
const Footer = () => {
  const router = useRouter();

  const links = [
    { label: "Patient Portal", href: "/patient/dashboard" },
    { label: "Clinician Dashboard", href: "/doctor/dashboard" },
    { label: "Clinic Admin Suite", href: "/admin/dashboard" },
    { label: "Public Landing", href: "/" },
  ];

  return (
    <footer className="w-full border-t border-card-border bg-white dark:bg-dark-card font-sans mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-8">

          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-teal to-brand-emerald flex items-center justify-center text-white shadow-md shadow-brand-teal/20 shrink-0">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-base bg-clip-text text-transparent bg-gradient-to-r from-foreground to-slate-500 block leading-tight">DermaFlow</span>
                <span className="text-[9px] font-bold text-brand-emerald uppercase tracking-wider font-mono">CLINIC OS</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-[240px]">
              AI-powered dermatology consultation platform connecting patients, clinicians, and clinics.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold text-brand-emerald">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse block" />
              HIPAA-Aligned Prototype
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Platform</h5>
            <nav className="space-y-2">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => router.push(link.href)}
                  className="block text-xs text-slate-500 hover:text-brand-teal transition-colors font-medium text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Powered By Column */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Built With</h5>
            <div className="space-y-2 text-xs text-slate-500">
              <p>Next.js 16 · Tailwind CSS · TypeScript</p>
              <p>Recharts · Lucide Icons · Geist Font</p>
              <p>Turbopack · Prisma ORM Schema</p>
            </div>
            <div className="pt-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">Healthcare System</span>
              <a
                href="https://www.medclinicx.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal hover:text-brand-emerald transition-colors group"
              >
                <span className="w-4 h-4 rounded bg-brand-teal/10 flex items-center justify-center group-hover:bg-brand-emerald/10 transition-colors">
                  <Building className="w-2.5 h-2.5" />
                </span>
                Med Clinic X
                <span className="text-slate-400 group-hover:text-brand-emerald text-[10px] transition-colors">↗</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} DermaFlow AI. All rights reserved. For demonstration purposes only — not for clinical use.
          </p>
          <p className="text-[11px] text-slate-400 flex items-center gap-1.5 flex-wrap justify-center">
            <span>Healthcare system by</span>
            <a
              href="https://www.medclinicx.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-teal hover:text-brand-emerald hover:underline transition-colors"
            >
              Med Clinic X
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

// ============================================================
// CLIENT WRAPPER ROOT
// ============================================================
export const ClientWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <StateProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground transition-all duration-300">
        <Header />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 relative">
          {children}
        </main>
        <Footer />
        <PortalSwitcherControl />
      </div>
    </StateProvider>
  );
};
