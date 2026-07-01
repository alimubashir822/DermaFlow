"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/StateContext";
import { 
  ArrowRight, 
  Camera, 
  ShieldCheck, 
  Sparkles, 
  UserCheck, 
  Heart, 
  Clock, 
  ArrowUpRight 
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const { setRole } = useAppState();

  const handleStartAsPatient = () => {
    setRole("patient");
    router.push("/patient/dashboard");
  };

  const handleStartAsDoctor = () => {
    setRole("doctor");
    router.push("/doctor/dashboard");
  };

  return (
    <div className="font-sans space-y-16 sm:space-y-24 py-4 sm:py-6">

      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden py-10 sm:py-16 md:py-20">
        {/* Background orbs */}
        <div className="absolute top-0 right-1/4 w-60 sm:w-96 h-60 sm:h-96 bg-brand-emerald/10 rounded-full blur-3xl -z-10 animate-pulse-slow" />
        <div className="absolute bottom-10 left-1/4 w-60 sm:w-96 h-60 sm:h-96 bg-brand-teal/10 rounded-full blur-3xl -z-10" />

        <div className="text-center space-y-6 max-w-4xl mx-auto px-2">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-brand-emerald text-xs font-semibold tracking-wide border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Next-Generation Healthcare SaaS</span>
          </div>

          {/* Hero Title — fluid clamp */}
          <h1 className="hero-title px-2">
            AI-Powered Dermatology{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-teal via-brand-emerald to-emerald-400">
              Consultation Platform
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed px-4">
            Connecting patients, dermatologists, and clinics through intelligent skin care workflows.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 px-4">
            <button
              onClick={handleStartAsPatient}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-teal to-brand-emerald hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-teal-500/15 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Explore as Patient</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              onClick={handleStartAsDoctor}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:opacity-90 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>Dermatologist Dashboard</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-500 shrink-0" />
            </button>
          </div>

          <p className="text-xs text-slate-400 font-medium px-4">
            🔒 Fully HIPAA-aligned prototype with built-in audit trails.
          </p>
        </div>

        {/* Dashboard Mockup Preview */}
        <div className="mt-12 sm:mt-16 relative border border-card-border rounded-2xl bg-white dark:bg-dark-card shadow-2xl p-3 sm:p-4 max-w-5xl mx-auto overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-teal to-brand-emerald" />
          
          {/* Browser chrome bar */}
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-card-border">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-400 block" />
              <span className="w-3 h-3 rounded-full bg-amber-400 block" />
              <span className="w-3 h-3 rounded-full bg-emerald-400 block" />
            </div>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-0.5 rounded-full truncate">
              app.dermaflow.ai/patient/dashboard
            </span>
          </div>

          {/* Preview grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/60 p-3 sm:p-4 rounded-xl">
            {/* Patient Journey Card */}
            <div className="bg-white dark:bg-dark-card p-4 rounded-xl border border-card-border shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Sarah's Skin Journey</span>
                <span className="text-[9px] bg-emerald-500/15 text-brand-emerald font-semibold px-2 py-0.5 rounded-full btn-sm">Active</span>
              </div>
              <div className="space-y-2">
                {[
                  { icon: Clock, label: "Intake Phase", sub: "Completed May 15", done: true },
                  { icon: Camera, label: "Progress Photos (Wk 4)", sub: "Completed June 15", done: true },
                  { icon: null, label: "Maintenance Follow-up", sub: "Scheduled July 12", done: false },
                ].map((step, i) => (
                  <div key={i} className={`flex gap-3 items-start border-l-2 pl-3 ${step.done ? "border-emerald-500" : "border-slate-300 dark:border-slate-700"}`}>
                    {step.icon 
                      ? <step.icon className="w-3.5 h-3.5 text-brand-emerald shrink-0 mt-0.5" />
                      : <div className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 shrink-0 mt-0.5" />
                    }
                    <div>
                      <h4 className={`text-xs font-bold ${!step.done ? "text-slate-400" : ""}`}>{step.label}</h4>
                      <p className="text-[10px] text-slate-400">{step.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Summary Card */}
            <div className="bg-white dark:bg-dark-card p-4 rounded-xl border border-card-border shadow-sm space-y-3 md:col-span-2">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-emerald" />
                  <span className="text-xs font-bold">AI Skin Assistant Summary</span>
                </div>
                <span className="text-[9px] font-mono text-slate-400">VisionTelemetry-v1.4</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg text-xs space-y-2 border border-card-border">
                <div className="flex justify-between text-[11px] font-medium border-b border-card-border pb-1 flex-wrap gap-1">
                  <span>Detected Signatures:</span>
                  <span className="text-brand-emerald font-semibold">Papulopustular Acne (High Likelihood)</span>
                </div>
                <ul className="text-[10px] space-y-1 text-slate-500 list-disc list-inside">
                  <li>Erythematous papules distributed primarily across the zygomatic arch.</li>
                  <li>Secondary scarring markers detected on cheek contours.</li>
                  <li>Suggested Clinician Focus: Ask patient about stress levels and dietary changes.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WORKFLOW STEPS ===================== */}
      <section className="space-y-10 sm:space-y-12">
        <div className="text-center space-y-3 px-4">
          <h2 className="font-extrabold tracking-tight">The Consultation Workflow</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
            Bridging the gap between patient concerns and medical treatment plans in four simple steps.
          </p>
        </div>

        <div className="card-grid-4">
          {[
            {
              step: "01", title: "Skin Concern Intake",
              desc: "Patients document concerns, choose symptoms, and upload skin images from multiple angles.",
              icon: Camera, color: "text-emerald-500 bg-emerald-500/10",
            },
            {
              step: "02", title: "AI Analysis Prep",
              desc: "Vision models map skin anomalies, highlight zones of concern, and prepare a clinician briefing.",
              icon: Sparkles, color: "text-teal-500 bg-teal-500/10",
            },
            {
              step: "03", title: "Doctor Plan Creation",
              desc: "Board-certified dermatologists verify telemetry, design custom routines, and write prescriptions.",
              icon: UserCheck, color: "text-sky-500 bg-sky-500/10",
            },
            {
              step: "04", title: "Routine Check-in",
              desc: "Patients check off routines, upload weekly photos, and discuss progress with their doctor.",
              icon: Heart, color: "text-rose-500 bg-rose-500/10",
            },
          ].map((item, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-dark-card p-5 sm:p-6 rounded-2xl border border-card-border space-y-4 hover:border-brand-teal/30 hover:-translate-y-1 transition-all duration-300 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div className={`p-3 rounded-xl ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-2xl font-extrabold text-slate-200 dark:text-slate-800">{item.step}</span>
              </div>
              <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== FEATURES GRID ===================== */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div className="space-y-6 order-2 lg:order-1">
          <h2 className="font-extrabold tracking-tight leading-tight">
            Designed for Clinics, Scaled for Growth
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            DermaFlow is not just a patient application; it's a practice management environment. Administrators monitor staff performance, review image access audit logs, and inspect patient retention telemetry.
          </p>

          <div className="space-y-4">
            {[
              { title: "HIPAA Compliant Logging", desc: "Every image access and medical plan update is tracked in immutable audit reports." },
              { title: "Custom Skincare Protocols", desc: "Clinicians compile product databases and build re-usable template phases." },
              { title: "Progress Compare Sliders", desc: "Compare multi-week progress side-by-side to review treatment efficacy." },
            ].map((feature, i) => (
              <div key={i} className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold">{feature.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics preview panel */}
        <div className="bg-gradient-to-tr from-brand-teal/20 via-brand-emerald/10 to-transparent p-5 sm:p-6 rounded-2xl border border-card-border/60 shadow-xl space-y-5 order-1 lg:order-2">
          <div className="flex items-center justify-between border-b border-card-border/60 pb-3 flex-wrap gap-2">
            <span className="text-xs font-bold">Clinic Operations Analytics</span>
            <span className="text-[10px] bg-sky-500/10 text-sky-500 font-semibold px-2 py-0.5 rounded btn-sm">Real-Time</span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: "Active Consultations", val: "1,248", change: "+12% MoM" },
              { label: "Revenue generated", val: "$48,930", change: "+18% MoM" },
              { label: "Completion Rate", val: "94.2%", change: "+2.1%" },
              { label: "Patient Growth", val: "298", change: "+30 days" },
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-dark-card p-3 sm:p-4 rounded-xl border border-card-border">
                <span className="text-[10px] text-slate-400 block font-medium leading-tight">{stat.label}</span>
                <span className="text-base sm:text-lg font-extrabold text-foreground block mt-1">{stat.val}</span>
                <span className="text-[9px] text-brand-emerald font-semibold block mt-0.5">{stat.change}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== PRICING ===================== */}
      <section className="space-y-10 sm:space-y-12">
        <div className="text-center space-y-3 px-4">
          <h2 className="font-extrabold tracking-tight">Flexible SaaS Pricing</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
            Whether you are a single practitioner or a clinic network, DermaFlow scales with you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              name: "Patient Consult", price: "$49", unit: "/session",
              desc: "Get clinical advice and treatment recipes from board-certified clinicians.",
              features: [
                "Detailed AI photo pre-screening",
                "Assigned Dermatologist Review",
                "Personalized Skincare Routine",
                "Daily check-in reminders & chat",
              ],
              button: "Get Started Now",
              action: handleStartAsPatient,
              popular: false,
            },
            {
              name: "Practice Partner", price: "$199", unit: "/month",
              desc: "Perfect for solo dermatologists looking to move consultations online.",
              features: [
                "Up to 250 active consultations",
                "Intelligent Clinician AI Summarizer",
                "Patient progress gallery sliders",
                "HIPAA-aligned audit trails",
              ],
              button: "Launch Practice Workspace",
              action: handleStartAsDoctor,
              popular: true,
            },
            {
              name: "Clinic Network", price: "$599", unit: "/month",
              desc: "For multi-branch networks, medical spas, and larger institutes.",
              features: [
                "Unlimited dermatologists & staff",
                "Multi-location analytics console",
                "Advanced custom API integrations",
                "Audit export logs & HIPAA exports",
              ],
              button: "Access Admin Suite",
              action: () => { setRole("admin"); router.push("/admin/dashboard"); },
              popular: false,
            },
          ].map((tier, idx) => (
            <div 
              key={idx} 
              className={`bg-white dark:bg-dark-card rounded-2xl p-6 sm:p-8 border relative flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 ${
                tier.popular ? "border-brand-teal ring-2 ring-brand-teal/20" : "border-card-border"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 right-5 sm:right-6 text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-brand-teal to-brand-emerald text-white px-3 py-1 rounded-full border border-emerald-400/20">
                  Most Popular
                </span>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-foreground">{tier.name}</h3>
                  <div className="flex items-baseline mt-2 gap-1">
                    <span className="text-3xl font-extrabold">{tier.price}</span>
                    <span className="text-xs text-slate-500 font-medium">{tier.unit}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 font-normal leading-relaxed">{tier.desc}</p>
                </div>

                <div className="h-px bg-card-border" />

                <ul className="space-y-2.5">
                  {tier.features.map((feat, fidx) => (
                    <li key={fidx} className="flex gap-2.5 items-start text-xs font-normal">
                      <ShieldCheck className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                      <span className="text-slate-500 dark:text-slate-350 leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={tier.action}
                className={`w-full mt-8 py-3 px-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer ${
                  tier.popular
                    ? "bg-gradient-to-r from-brand-teal to-brand-emerald text-white hover:opacity-95 shadow-md shadow-teal-500/10"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {tier.button}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
