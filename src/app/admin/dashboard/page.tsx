"use client";

import React, { useEffect, useState } from "react";
import { useAppState } from "@/context/StateContext";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { 
  Users, 
  DollarSign, 
  Activity, 
  ShieldCheck, 
  MapPin, 
  Building,
  Star,
  CheckCircle,
  FileCheck,
  Search,
  TrendingUp,
  Percent,
  Receipt
} from "lucide-react";

// Mock charts telemetry filtered by clinic
// Mock charts telemetry filtered by clinic
const revenueDataAll = [
  { month: "Jan", revenue: 24000, consultations: 420 },
  { month: "Feb", revenue: 29000, consultations: 480 },
  { month: "Mar", revenue: 35000, consultations: 590 },
  { month: "Apr", revenue: 31000, consultations: 520 },
  { month: "May", revenue: 42000, consultations: 680 },
  { month: "Jun", revenue: 48930, consultations: 742 },
];

const revenueDataMap: Record<string, typeof revenueDataAll> = {
  all: revenueDataAll,
  "clinic-1": [
    { month: "Jan", revenue: 16000, consultations: 280 },
    { month: "Feb", revenue: 19000, consultations: 310 },
    { month: "Mar", revenue: 23000, consultations: 380 },
    { month: "Apr", revenue: 20000, consultations: 330 },
    { month: "May", revenue: 27000, consultations: 440 },
    { month: "Jun", revenue: 32000, consultations: 485 },
  ],
  "clinic-2": [
    { month: "Jan", revenue: 8000, consultations: 140 },
    { month: "Feb", revenue: 10000, consultations: 170 },
    { month: "Mar", revenue: 12000, consultations: 210 },
    { month: "Apr", revenue: 11000, consultations: 190 },
    { month: "May", revenue: 15000, consultations: 240 },
    { month: "Jun", revenue: 16930, consultations: 257 },
  ]
};

const concernDistributionAll = [
  { name: "Acne", count: 480, color: "#10b981" },
  { name: "Skin Irritation", count: 290, color: "#f59e0b" },
  { name: "Pigmentation", count: 210, color: "#06b6d4" },
  { name: "Hair Loss", count: 180, color: "#3b82f6" },
  { name: "Anti-aging", count: 120, color: "#ec4899" },
];

const concernDistributionMap: Record<string, typeof concernDistributionAll> = {
  all: concernDistributionAll,
  "clinic-1": [
    { name: "Acne", count: 320, color: "#10b981" },
    { name: "Skin Irritation", count: 180, color: "#f59e0b" },
    { name: "Pigmentation", count: 80, color: "#06b6d4" },
    { name: "Hair Loss", count: 90, color: "#3b82f6" },
    { name: "Anti-aging", count: 40, color: "#ec4899" },
  ],
  "clinic-2": [
    { name: "Acne", count: 160, color: "#10b981" },
    { name: "Skin Irritation", count: 110, color: "#f59e0b" },
    { name: "Pigmentation", count: 130, color: "#06b6d4" },
    { name: "Hair Loss", count: 90, color: "#3b82f6" },
    { name: "Anti-aging", count: 80, color: "#ec4899" },
  ]
};

export default function AdminDashboard() {
  const { auditLogs, doctors, consultations, invoices, clinics, logAction } = useAppState();
  const [activeTab, setActiveTab] = useState<"overview" | "billing" | "logs">("overview");
  
  // Multi-Clinic SaaS Filter state
  const [selectedClinicId, setSelectedClinicId] = useState<string>("all");
  
  const [logFilter, setLogFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    logAction("ADMIN_DASHBOARD_ACCESS", "Admin loaded Clinic OS Central Operations Console");
  }, []);

  const activeRevenueData = revenueDataMap[selectedClinicId] || revenueDataMap.all;
  const activeConcernData = concernDistributionMap[selectedClinicId] || concernDistributionMap.all;

  const totalConsultations = activeRevenueData.reduce((acc, curr) => acc + curr.consultations, 0);
  const currentMonthRevenue = activeRevenueData[activeRevenueData.length - 1].revenue;
  
  const getAuditActionColor = (action: string) => {
    switch (action) {
      case "IMAGE_ACCESS": return "bg-rose-500/10 text-rose-500 border border-rose-500/20";
      case "TREATMENT_PLAN_UPDATE": return "bg-sky-500/10 text-sky-500 border border-sky-500/20";
      case "CONSULTATION_REQUEST": return "bg-amber-500/10 text-amber-500 border border-amber-500/20";
      case "ROLE_SWITCH": return "bg-purple-500/10 text-purple-600 border border-purple-500/20";
      case "TELEMED_CALL_START": return "bg-teal-500/10 text-brand-emerald border border-emerald-500/20";
      default: return "bg-slate-500/10 text-slate-500 border border-slate-500/20";
    }
  };

  // Filters doctor performance cards based on clinic branch selection
  const filteredDoctors = doctors.filter(doc => {
    if (selectedClinicId === "all") return true;
    return doc.clinicId === selectedClinicId;
  });

  const filteredInvoices = invoices.filter(inv => {
    const matchesClinic = selectedClinicId === "all" || inv.clinicId === selectedClinicId;
    const matchesSearch = inv.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          inv.services.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClinic && matchesSearch;
  });

  const filteredLogs = auditLogs.filter(log => {
    const matchesFilter = logFilter === "all" || log.action === logFilter;
    const matchesSearch = log.details.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.user.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 sm:space-y-8 font-sans">
      
      {/* Title & Multi-location branch dropdown filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-semibold text-purple-500 uppercase tracking-wider font-mono">Central Clinic OS</span>
          <h2 className="text-2xl font-black mt-0.5 tracking-tight">Clinic OS Administration Suite</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          {/* Clinic Swapper selector */}
          <div className="flex items-center gap-2 text-xs w-full sm:w-auto">
            <span className="font-bold text-slate-400">Branch Location:</span>
            <select
              value={selectedClinicId}
              onChange={(e) => {
                setSelectedClinicId(e.target.value);
                const branchName = e.target.value === "all" ? "All Locations" : clinics.find(c => c.id === e.target.value)?.name || e.target.value;
                logAction("BRANCH_SWITCH", `Filtered dashboard stats by location: [${branchName}]`);
              }}
              className="bg-white dark:bg-dark-card border border-card-border rounded-xl px-3 py-2 text-xs font-bold focus:outline-none cursor-pointer"
            >
              <option value="all">All Locations (Downtown + Westside)</option>
              {clinics.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Tab switches — scrollable on small screens */}
          <div className="tab-nav-scroll bg-slate-50 dark:bg-slate-900 p-1 rounded-xl border border-card-border">
            {[
              { id: "overview", label: "Clinic Metrics" },
              { id: "billing", label: "Billing & Invoices" },
              { id: "logs", label: "HIPAA Logs" }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`shrink-0 text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === t.id ? "bg-white dark:bg-dark-card shadow text-foreground" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Main workspaces */}
      
      {activeTab === "overview" && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* 4 Metric cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Active Consultations", val: totalConsultations, subtitle: "Total processed in OS", icon: Activity, color: "text-emerald-500 bg-emerald-500/10" },
              { label: "Clinic Revenue", val: `$${currentMonthRevenue.toLocaleString()}`, subtitle: "+18% growth this month", icon: DollarSign, color: "text-sky-500 bg-sky-500/10" },
              { label: "Active Roster Size", val: filteredDoctors.length, subtitle: "Dermatologists online", icon: Users, color: "text-purple-500 bg-purple-500/10" },
              { label: "HIPAA Security Events", val: auditLogs.length, subtitle: "Immutable ledger logged", icon: ShieldCheck, color: "text-teal-500 bg-teal-500/10" },
            ].map((stat, sidx) => (
              <div key={sidx} className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-card-border shadow-sm flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">{stat.label}</span>
                  <span className="text-2xl font-black text-foreground block">{stat.val}</span>
                  <span className="text-[10px] text-slate-500 block font-normal">{stat.subtitle}</span>
                </div>
                <div className={`p-4 rounded-2xl ${stat.color} shrink-0`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>

          {/* Premium Analytics Ratios */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Treatment Acceptance Rate", val: "92%", color: "text-emerald-500 border-emerald-500/20 bg-emerald-500/5", desc: "Intakes converted to active skincare treatment plans." },
              { label: "Patient Retention Index", val: "88%", color: "text-sky-500 border-sky-500/20 bg-sky-500/5", desc: "Patients logging 2+ progress diary entry photos weekly." },
              { label: "Follow-Up Completion Rate", val: "85%", color: "text-purple-500 border-purple-500/20 bg-purple-500/5", desc: "Automated smart check-in triggers clicked by patients." }
            ].map((ratio, idx) => (
              <div key={idx} className={`p-5 rounded-2xl border flex items-center gap-4 ${ratio.color}`}>
                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm shrink-0">
                  <Percent className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black">{ratio.val}</span>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Ratio</span>
                  </div>
                  <span className="text-xs font-bold text-foreground block mt-0.5">{ratio.label}</span>
                  <p className="text-[10px] text-slate-400 mt-1 font-normal leading-normal">{ratio.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recharts Graphics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Area chart: Revenue */}
            <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-card-border">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 font-sans">Monthly Revenue Growth</span>
                <span className="text-[9px] bg-slate-105 dark:bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded">6 Months Telemetry</span>
              </div>
              
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activeRevenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="rgba(0,0,0,0.3)" />
                    <YAxis tick={{ fontSize: 10 }} stroke="rgba(0,0,0,0.3)" />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar chart: concerns */}
            <div className="lg:col-span-1 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-card-border">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 font-sans">Intakes by concern type</span>
                <span className="text-[9px] bg-slate-105 dark:bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded">Case Demographics</span>
              </div>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activeConcernData} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
                    <XAxis type="number" tick={{ fontSize: 10 }} stroke="rgba(0,0,0,0.3)" />
                    <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} stroke="rgba(0,0,0,0.3)" />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    <Bar dataKey="count" fill="#10b981" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Bottom Grid: Doctor list & Clinic branches */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Doctors performance */}
            <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6">
              <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200">Clinical Staff Performance</h3>
              
              <div className="space-y-4">
                {filteredDoctors.map((doc) => {
                  const docCases = consultations.filter(c => c.doctorId === doc.id);
                  const completedCases = docCases.filter(c => c.status === "completed").length;
                  return (
                    <div key={doc.id} className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 p-4 border border-card-border rounded-xl bg-slate-50 dark:bg-slate-900/60 text-xs leading-relaxed hover:border-brand-teal/20 transition-all">
                      <div className="flex gap-3 items-center">
                        <img 
                          src={doc.avatar} 
                          alt="Doctor" 
                          className="w-11 h-11 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <span className="font-bold text-foreground block text-sm font-sans">{doc.name}</span>
                          <span className="text-[10px] text-slate-400 block font-normal mt-0.5">{doc.specialty}</span>
                          <span className="text-[9px] text-slate-400 block font-normal font-mono mt-0.5">
                            Branch: {clinics.find(c => c.id === doc.clinicId)?.name || 'Downtown Hub'}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-6 text-center sm:text-right">
                        <div>
                          <span className="text-[10px] text-slate-405 block font-medium">Cases Assigned</span>
                          <span className="font-bold text-foreground text-sm block mt-1">{docCases.length}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-405 block font-medium">Completion Rate</span>
                          <span className="font-bold text-brand-emerald text-sm block mt-1">
                            {docCases.length > 0 ? `${Math.round((completedCases / docCases.length) * 100)}%` : "0%"}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-405 block font-medium">Rating Index</span>
                          <div className="flex items-center justify-center sm:justify-end gap-1 font-bold text-amber-500 mt-1">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            <span>{doc.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clinic branches */}
            <div className="lg:col-span-1 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-850 dark:text-slate-200 font-sans">Active Clinic Branches</h3>
              
              <div className="space-y-3 text-xs leading-relaxed">
                {clinics.map((branch) => (
                  <div key={branch.id} className="border border-card-border rounded-xl p-4 space-y-2 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 transition-all">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-foreground">{branch.name}</span>
                      <span className="text-[8px] bg-purple-500/10 text-purple-650 px-2 py-0.5 rounded font-semibold font-mono">{branch.branchType}</span>
                    </div>
                    <div className="flex gap-1.5 text-[10px] text-slate-405">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{branch.address}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 2. Billing & Invoices Tab */}
      {activeTab === "billing" && (
        <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6 animate-in fade-in duration-300 text-xs">
          <div className="pb-3 border-b border-card-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">Clinic Billing Invoice Registry</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Track payments and subscription invoicing streams</p>
            </div>
            
            {/* Search filter */}
            <div className="relative flex items-center w-full sm:w-auto">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search patient or service..."
                className="bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl pl-9 pr-4 py-1.5 focus:outline-none text-xs w-full sm:w-56"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-card-border text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                  <th className="pb-3">Invoice ID</th>
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Clinic Branch</th>
                  <th className="pb-3">Service Details</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border/60">
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-500/5 transition-all">
                    <td className="py-3.5 font-mono text-slate-400">{inv.id.substring(0, 8)}</td>
                    <td className="py-3.5 font-bold text-foreground">{inv.patientName}</td>
                    <td className="py-3.5 text-slate-550">{inv.clinicName}</td>
                    <td className="py-3.5 text-slate-550">{inv.services}</td>
                    <td className="py-3.5 font-extrabold text-foreground">${inv.amount}</td>
                    <td className="py-3.5 text-right">
                      <span className="text-[9px] bg-emerald-500/10 text-brand-emerald px-2 py-0.5 rounded-full font-bold">
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. HIPAA logs tab layout */}
      {activeTab === "logs" && (
        <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6 animate-in fade-in duration-300 text-xs">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-card-border">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">HIPAA Security Audit Ledger</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Immutable records of patient file access and medical amendments</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto text-xs font-medium font-sans">
              
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search user, action, details..."
                  className="bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl pl-9 pr-4 py-1.5 focus:outline-none text-xs w-full sm:w-56"
                />
              </div>

              <select
                value={logFilter}
                onChange={(e) => setLogFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-3 py-1.5 focus:outline-none font-bold"
              >
                <option value="all">All Actions</option>
                <option value="IMAGE_ACCESS">IMAGE_ACCESS</option>
                <option value="TREATMENT_PLAN_UPDATE">TREATMENT_PLAN_UPDATE</option>
                <option value="CONSULTATION_REQUEST">CONSULTATION_REQUEST</option>
                <option value="ROLE_SWITCH">ROLE_SWITCH</option>
                <option value="BRANCH_SWITCH">BRANCH_SWITCH</option>
                <option value="TELEMED_CALL_START">TELEMED_CALL_START</option>
              </select>

            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-card-border text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3">Timestamp</th>
                  <th className="pb-3">Action</th>
                  <th className="pb-3">Operator</th>
                  <th className="pb-3">Details</th>
                  <th className="pb-3 text-right">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border/60">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-slate-400 font-normal">
                      No matching security logs found.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-500/5 transition-all">
                      <td className="py-3.5 font-mono text-[10px] text-slate-405">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3.5">
                        <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${getAuditActionColor(log.action)}`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <div className="font-bold text-foreground">{log.user}</div>
                        <span className="text-[9px] text-slate-405 capitalize font-medium">{log.role}</span>
                      </td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-350 font-normal pr-4">
                        {log.details}
                      </td>
                      <td className="py-3.5 text-right font-mono text-[10px] text-slate-405 font-normal">
                        {log.location}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      )}

    </div>
  );
}
