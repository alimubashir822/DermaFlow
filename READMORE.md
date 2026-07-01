<div align="center">

# 🌿 DermaFlow AI — Clinic OS

### AI-Powered Dermatology Consultation Platform

*The complete digital dermatology care journey — from patient intake to treatment follow-up.*

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Healthcare](https://img.shields.io/badge/Healthcare-HIPAA_Aligned-059669?style=flat-square)](https://www.medclinicx.com/)

</div>

---

## 📖 Overview

**DermaFlow** is a full-stack AI-powered dermatology SaaS platform concept, positioning itself as the *"AI Skin Health Operating System"* for clinics, dermatologists, and patients.

Instead of a simple image-upload-and-check tool, DermaFlow delivers a **complete consultation workflow**:

```
Patient Concern Intake
        ↓
AI Pre-Screening & Analysis
        ↓
Dermatologist Review & Plan Creation
        ↓
Treatment Routine & Regimen Tracking
        ↓
Progress Photo Logging & Follow-up
```

> **Healthcare system by [Med Clinic X](https://www.medclinicx.com/)**

---

## 🚀 Live Demo

The app runs three fully interactive workspace portals out of the box:

| Portal | Role | Route |
|--------|------|-------|
| 🟢 Patient Space | Patient (Sarah Miller) | `/patient/dashboard` |
| 🔵 Clinician Desk | Dr. Emily Jenkins (Dermatologist) | `/doctor/dashboard` |
| 🟣 Admin Suite | Clinic Administrator | `/admin/dashboard` |

Switch between portals using the **floating Clinic OS Sandbox** button at the bottom-right corner of the screen.

---

## 🌟 Key Features

### 👤 Patient Experience

| Feature | Description |
|---------|-------------|
| **Skin Passport** | Permanent digital skin identity with type, concerns, allergies, and lifestyle data |
| **Consultation Intake** | Rich symptom form with photo upload, product history, and duration tracking |
| **AI Before & After** | Side-by-side progress photo comparison with AI improvement scoring |
| **Skin Diary** | Weekly photo logging with personal notes for each treatment phase |
| **Routine Tracker** | Daily AM/PM routine check-off system with adherence streaks |
| **Ingredient Checker** | AI compatibility scanner for skincare ingredient pairings |
| **AI Skin Coach** | Interactive chat-based coach with personalized skincare tips |
| **Family Profiles** | Multi-profile management for the whole family under one account |
| **Billing Portal** | Invoice history, payment status, and receipt access |
| **Telederm Video Call** | Live video consultation room with real-time chat and regimen review |

### 🩺 Dermatologist Experience

| Feature | Description |
|---------|-------------|
| **Patient 360° View** | Complete patient file with skin passport, photos, AI pre-screening, and history |
| **Skin Diary Analysis** | Visual inspection of uploaded progress photos with markers toggle |
| **Regimen Formulation** | Treatment plan builder: phases, routine items, medications, clinical notes |
| **Follow-up Automation** | AI-drafted follow-up messages and care reminders |
| **AI Copilot** | Clinical suggestion engine providing evidence-based product and protocol recommendations |
| **Patient Queue** | Filterable case queue (pending / reviewing / completed) |
| **Video Consultation Room** | Active call mode with live chat and regimen display panel |

### 🏥 Clinic Admin Experience

| Feature | Description |
|---------|-------------|
| **Multi-Clinic Dashboard** | Toggle analytics between all branches or individual clinic locations |
| **Revenue Analytics** | Monthly revenue and consultation trend charts (Area + Bar) |
| **Concern Distribution** | Patient concern category breakdown with visual charts |
| **Staff Performance** | Doctor ratings, active consultations, completion rates |
| **Billing Ledger** | Complete invoice tracking with search, clinic filter, and status |
| **HIPAA Audit Logs** | Immutable, real-time action logs with role, user, and location tracking |

---

## 🏗️ Architecture

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 (custom `@theme` tokens) |
| **State** | React Context API + `localStorage` persistence |
| **Charts** | Recharts (AreaChart, BarChart) |
| **Icons** | Lucide React |
| **Fonts** | Geist Sans + Geist Mono (Google Fonts) |
| **DB Schema** | Prisma ORM (schema-only, no live DB) |
| **Build** | Turbopack (Next.js bundler) |

### Project Structure

```
dermaflow-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with metadata & favicon
│   │   ├── page.tsx             # Landing page / marketing site
│   │   ├── globals.css          # Design system: tokens, responsive utilities
│   │   ├── patient/dashboard/   # Patient Clinic OS workspace
│   │   ├── doctor/dashboard/    # Dermatologist workspace
│   │   └── admin/dashboard/     # Clinic admin operations suite
│   ├── components/
│   │   └── ClientWrapper.tsx    # Header + Footer + Portal switcher + State provider
│   └── context/
│       └── StateContext.tsx     # Full app state: consultations, profiles, invoices, audit
├── prisma/
│   └── schema.prisma            # Data model: Org, Clinic, SkinProfile, Invoice
├── public/
│   └── favicon.png              # DermaFlow brand favicon
├── READMORE.md                  # This file — full project documentation
└── README.md                    # Quick start guide
```

---

## 🎨 Design System

DermaFlow uses a custom design token system defined in `globals.css`:

```css
@theme {
  --color-brand-emerald: #059669;  /* Primary action */
  --color-brand-teal:    #0d9488;  /* Accent / gradient */
  --color-brand-mint:    #10b981;  /* Soft highlight */
  --color-brand-accent:  #0284c7;  /* Sky blue for doctor portal */
  --color-dark-bg:       #0b0f19;  /* Dark mode background */
  --color-dark-card:     #131b2e;  /* Dark mode cards */
}
```

### Responsive Breakpoints

| Breakpoint | Range | Target |
|---|---|---|
| Base | < 480px | Mobile phones |
| `sm:` | ≥ 480px | Large phones |
| `md:` | ≥ 768px | Tablets |
| `lg:` | ≥ 1024px | Laptops |
| `xl:` | ≥ 1280px | Desktops |

All typography uses `clamp()` for fluid scaling. All interactive elements have a minimum `44px` touch target (iOS guidelines).

---

## 🔐 Security & Compliance Features

- **HIPAA-Aligned Audit Logging** — every image access, plan update, role switch, and video call is logged with user, role, timestamp, and location
- **Immutable Audit Trail** — logs are append-only and displayed in real-time in the admin console
- **Role-Based Access** — patient / doctor / admin roles are strictly separated with portal-level routing
- **Privacy by Design** — no real patient data is used; all content is simulated for demonstration

---

## 🛠️ Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/dermaflow.git
cd dermaflow

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 📦 State Management

All app state is managed through `StateContext.tsx` using React Context + `useReducer` pattern, persisted to `localStorage`:

```typescript
// Key state slices
consultations[]      // All patient consultation records
familyProfiles[]     // Multi-profile patient identities (Skin Passport)
doctors[]            // Registered dermatologist profiles
invoices[]           // Billing & invoice ledger
auditLogs[]          // HIPAA-compliant action log stream
clinics[]            // Multi-branch clinic registry
isCallActive         // Telederm video call session state
callRoomId           // Active room identifier
```

---

## 🗺️ Roadmap

- [ ] Gemini Vision API integration for real AI skin analysis
- [ ] Stripe payment processing for real billing
- [ ] Firebase / Supabase backend for live data
- [ ] Push notification system for appointment reminders
- [ ] PWA (Progressive Web App) offline support
- [ ] Multi-language support (i18n)
- [ ] Export treatment plans as PDF

---

## 🤝 Built For

This platform is designed for:

- **Dermatology clinics** seeking to digitize their consultation and follow-up workflows
- **Solo dermatologists** wanting a modern online practice management tool
- **Multi-branch clinic networks** requiring consolidated analytics and staff management
- **Patients** seeking professional, AI-assisted skin health guidance with ongoing monitoring

---

## 🏢 Credits & Attribution

| | |
|---|---|
| **Healthcare System** | [Med Clinic X](https://www.medclinicx.com/) |
| **Framework** | [Vercel / Next.js](https://nextjs.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Charts** | [Recharts](https://recharts.org/) |

---

<div align="center">

**Healthcare system by [Med Clinic X](https://www.medclinicx.com/)**

*DermaFlow AI — For demonstration purposes only. Not intended for clinical use.*

</div>
