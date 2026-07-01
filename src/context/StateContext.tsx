"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types definition
export type UserRole = "patient" | "doctor" | "admin";

export interface SkinProfile {
  skinType: "combination" | "dry" | "oily" | "normal";
  concerns: string[];
  allergies: string;
  previousTreatments: string;
  lifestyle: {
    stress: "low" | "medium" | "high";
    diet: string;
    sleepHours: number;
  };
}

export interface FamilyProfile {
  id: string;
  name: string;
  relation: "Self" | "Mother" | "Child";
  age: number;
  avatarColor: string;
  skinProfile: SkinProfile;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  branchType: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  clinicId: string; // Clinic branch association
  avatar: string;
  availability: string[];
  rating: number;
}

export interface ProgressPhoto {
  id: string;
  date: string;
  url: string;
  phase: string;
}

export interface RoutineItem {
  id: string;
  timeOfDay: "morning" | "evening" | "both";
  productName: string;
  category: "cleanser" | "treatment" | "sunscreen" | "moisturizer" | "medication";
  instructions: string;
  completedDays: string[]; // dates checked off
}

export interface TreatmentPlan {
  id: string;
  phases: {
    phase: string;
    description: string;
  }[];
  routines: RoutineItem[];
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    instructions: string;
  }[];
  notes: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  sender: "patient" | "doctor" | "ai";
  text: string;
  timestamp: string;
}

export interface SkinImage {
  id: string;
  url: string;
  type: "face" | "area" | "progress";
  uploadedAt: string;
  notes?: string; // Diary notes
  aiMarkers?: { x: number; y: number; label: string; severity: "low" | "medium" | "high" }[];
}

export interface IntakeAnswers {
  durationMonths: number;
  currentProducts: string[];
  mainQuestions: string[];
}

export interface GamifiedGoal {
  id: string;
  title: string;
  completed: boolean;
  points: number;
}

export interface FollowUpAutomation {
  id: string;
  title: string;
  triggerDays: number;
  status: "scheduled" | "sent" | "completed";
  message: string;
}

export interface Consultation {
  id: string;
  profileId: string; // Family profile ID
  clinicId: string; // Multi-clinic branch association
  patientName: string;
  patientAge: number;
  concern: "Acne" | "Hair loss" | "Pigmentation" | "Skin irritation" | "Anti-aging";
  description: string;
  status: "pending" | "reviewing" | "completed";
  doctorId: string;
  createdAt: string;
  uploadedImages: SkinImage[];
  intakeAnswers?: IntakeAnswers;
  goals: GamifiedGoal[];
  followUps: FollowUpAutomation[];
  aiSummary: {
    visibleConcerns: string[];
    suggestedQuestions: string[];
    timelineAssessment: string;
    metrics: { dryness: number; redness: number; texture: number };
  };
  treatmentPlan?: TreatmentPlan;
  progressTimeline: {
    date: string;
    title: string;
    description: string;
    icon: string;
  }[];
  messages: Message[];
}

export interface Invoice {
  id: string;
  profileId: string;
  patientName: string;
  clinicId: string;
  clinicName: string;
  amount: number;
  date: string;
  status: "Paid" | "Unpaid";
  services: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  details: string;
  location: string;
}

interface StateContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  clinics: Clinic[];
  doctors: Doctor[];
  consultations: Consultation[];
  auditLogs: AuditLog[];
  invoices: Invoice[];
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  
  // Family profiles
  familyProfiles: FamilyProfile[];
  activeProfileId: string;
  setActiveProfileId: (id: string) => void;
  updateSkinProfile: (profileId: string, skinProfile: SkinProfile) => void;

  // Telederm Calling state
  isCallActive: boolean;
  callRoomId: string | null;
  startVideoCall: (roomId: string) => void;
  endVideoCall: () => void;

  // Actions
  createConsultation: (
    profileId: string,
    concern: Consultation["concern"],
    description: string,
    images: { url: string; type: SkinImage["type"] }[],
    doctorId: string,
    answers: IntakeAnswers
  ) => void;
  updateTreatmentPlan: (consultationId: string, plan: TreatmentPlan) => void;
  addProgressPhoto: (consultationId: string, url: string, phase: string, notes?: string) => void;
  addMessage: (consultationId: string, message: Omit<Message, "id" | "timestamp">) => void;
  updateConsultationStatus: (consultationId: string, status: Consultation["status"]) => void;
  logAction: (action: string, details: string) => void;
  toggleRoutineItem: (consultationId: string, routineId: string, date: string) => void;
  triggerFollowUp: (consultationId: string, followUpId: string) => void;
  toggleGoalCompletion: (consultationId: string, goalId: string) => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

// Seeding Multi-Clinics
const defaultClinics: Clinic[] = [
  { id: "clinic-1", name: "Downtown Medical Suites", address: "148 Grand Ave, Suite 300", branchType: "Primary Hub" },
  { id: "clinic-2", name: "Westside Wellness Center", address: "931 Olympic Blvd, Floor 12", branchType: "Satellite Clinic" }
];

// Initial Family Profiles with Skin Profiles
const defaultFamilyProfiles: FamilyProfile[] = [
  { 
    id: "p-self", 
    name: "Sarah Miller (Self)", 
    relation: "Self", 
    age: 26, 
    avatarColor: "bg-emerald-500 text-white",
    skinProfile: {
      skinType: "combination",
      concerns: ["Acne", "Scarring"],
      allergies: "Sulfa Drugs",
      previousTreatments: "Salicylic Acid chemical peels (2x)",
      lifestyle: { stress: "high", diet: "High Glycemic dairy intake", sleepHours: 6 }
    }
  },
  { 
    id: "p-mother", 
    name: "Jane Miller (Mother)", 
    relation: "Mother", 
    age: 54, 
    avatarColor: "bg-purple-500 text-white",
    skinProfile: {
      skinType: "dry",
      concerns: ["Anti-aging", "Fine Lines"],
      allergies: "None",
      previousTreatments: "Laser Resurfacing (Wk 10)",
      lifestyle: { stress: "medium", diet: "Organic balanced", sleepHours: 7 }
    }
  },
  { 
    id: "p-child", 
    name: "Leo Miller (Child)", 
    relation: "Child", 
    age: 4, 
    avatarColor: "bg-amber-500 text-white",
    skinProfile: {
      skinType: "normal",
      concerns: ["Dry Pruritic Patches"],
      allergies: "Wool fabrics",
      previousTreatments: "None",
      lifestyle: { stress: "low", diet: "Standard child nutrition", sleepHours: 10 }
    }
  }
];

const defaultDoctors: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Emily Jenkins",
    specialty: "Acne & Inflammatory Skin Diseases",
    clinicId: "clinic-1",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=120",
    availability: ["Monday 9AM - 1PM", "Wednesday 2PM - 6PM", "Friday 9AM - 5PM"],
    rating: 4.9,
  },
  {
    id: "doc-2",
    name: "Dr. David Vance",
    specialty: "Pigmentation & Hair Pathology",
    clinicId: "clinic-2",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120",
    availability: ["Tuesday 10AM - 4PM", "Thursday 1PM - 7PM"],
    rating: 4.8,
  },
];

const defaultConsultations: Consultation[] = [
  {
    id: "cons-1",
    profileId: "p-self",
    clinicId: "clinic-1",
    patientName: "Sarah Miller",
    patientAge: 26,
    concern: "Acne",
    description: "Breakouts along jawline and cheeks. Redness and minor scarring that has worsened over the past 2 months despite using over-the-counter salicylic acid.",
    status: "completed",
    doctorId: "doc-1",
    createdAt: "2026-05-15T09:30:00Z",
    uploadedImages: [
      {
        id: "img-1",
        url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600",
        type: "face",
        uploadedAt: "2026-05-15T09:30:00Z",
        notes: "Intake checkin: Severe jawline flares.",
        aiMarkers: [
          { x: 35, y: 48, label: "Erythematous Papules", severity: "medium" },
          { x: 55, y: 62, label: "Closed Comedones", severity: "low" },
          { x: 42, y: 70, label: "Pustule Inflated", severity: "high" },
        ],
      },
      {
        id: "img-wk4",
        url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
        type: "progress",
        notes: "Week 4 Progress check: Active lesions drying out.",
        uploadedAt: "2026-06-15T09:30:00Z"
      }
    ],
    intakeAnswers: {
      durationMonths: 2,
      currentProducts: ["Salicylic Acid Cleanser", "Generic Moisturizer"],
      mainQuestions: ["Are these breakouts hormonal?", "Should I avoid sunscreen?", "Can I keep using Vitamin C?"]
    },
    goals: [
      { id: "g-1", title: "Upload Baseline Skin Image", completed: true, points: 50 },
      { id: "g-2", title: "Fill Pre-Consultation Survey", completed: true, points: 50 },
      { id: "g-3", title: "Attend Dermatologist Session", completed: true, points: 100 },
      { id: "g-4", title: "Check off 7 Days Skin Routine", completed: true, points: 150 },
      { id: "g-5", title: "Upload Week 4 Progress Photo", completed: true, points: 100 },
    ],
    followUps: [
      { id: "f-1", title: "Day 7 Care Check-in", triggerDays: 7, status: "completed", message: "Hey Sarah, how is your skin adjusting to Doxycycline? Respond here with any redness warnings." },
      { id: "f-2", title: "Day 30 Progress Check", triggerDays: 30, status: "completed", message: "Reminder: Time to upload your Month 1 progress photo so Dr. Jenkins can inspect healing indices." },
      { id: "f-3", title: "Day 90 Routine Assessment", triggerDays: 90, status: "scheduled", message: "Hi Sarah, your 90-day maintenance cycle is due. Please review your skin passport updates." }
    ],
    aiSummary: {
      visibleConcerns: ["Papulopustular Acne", "Erythema (Redness)", "Mild Post-Inflammatory Hyperpigmentation"],
      suggestedQuestions: [
        "Are these breakouts related to hormonal changes?",
        "Should I stop my current salicylic acid cleanser?",
        "Will sunscreen make my breakouts worse?",
      ],
      timelineAssessment: "Patient reports worsening symptoms over 2 months, matching moderate papulopustular distribution.",
      metrics: { dryness: 45, redness: 65, texture: 70 },
    },
    treatmentPlan: {
      id: "plan-1",
      phases: [
        { phase: "Phase 1: Calm Inflammation (Weeks 1-4)", description: "Focus on calming the active breakouts and rebuilding the skin barrier." },
        { phase: "Phase 2: Active Treatment (Weeks 5-12)", description: "Introduce retinoids to clear skin congestion and prevent future pustules." },
      ],
      routines: [
        {
          id: "r-1",
          timeOfDay: "both",
          productName: "Gentle Hydrating Cleanser",
          category: "cleanser",
          instructions: "Wash face gently with lukewarm water. Pat dry.",
          completedDays: ["2026-07-01", "2026-07-02"],
        },
        {
          id: "r-2",
          timeOfDay: "morning",
          productName: "Niacinamide 5% + Zinc Gel-Cream",
          category: "moisturizer",
          instructions: "Apply thin layer to the entire face to reduce redness.",
          completedDays: ["2026-07-01", "2026-07-02"],
        },
        {
          id: "r-3",
          timeOfDay: "evening",
          productName: "Adapalene 0.1% Gel",
          category: "treatment",
          instructions: "Apply a pea-sized amount to dry skin at night.",
          completedDays: ["2026-07-01"],
        },
        {
          id: "r-4",
          timeOfDay: "morning",
          productName: "Broad-Spectrum SPF 50+ (Fluid)",
          category: "sunscreen",
          instructions: "Crucial morning protection against hyperpigmentation.",
          completedDays: ["2026-07-01", "2026-07-02"],
        },
      ],
      medications: [
        {
          name: "Doxycycline Hyclate",
          dosage: "100mg",
          frequency: "Once daily",
          instructions: "Take with food and a full glass of water.",
        },
      ],
      notes: "Patient is advised to avoid picking lesions. Return in 4 weeks for follow-up evaluation.",
      updatedAt: "2026-05-16T14:20:00Z",
    },
    progressTimeline: [
      { date: "May 15, 2026", title: "Initial intake requested", description: "Uploaded baseline face photo. Intake questionnaire answered.", icon: "Upload" },
      { date: "May 16, 2026", title: "Treatment Plan Created", description: "Dr. Jenkins assigned active daily routines and 100mg Doxycycline.", icon: "ClipboardList" },
      { date: "Jun 15, 2026", title: "Month 1 Progress Upload", description: "Submitted mid-treatment status photos. Barrier index shows 25% improvement.", icon: "Camera" },
    ],
    messages: [
      { id: "msg-1", sender: "patient", text: "Hi Doctor Emily, I'm starting the adapalene tonight. Is it normal to feel a slight tingling sensation?", timestamp: "2026-05-16T20:15:00Z" },
      { id: "msg-2", sender: "doctor", text: "Yes, Sarah. Mild tingling or dryness is very common in the first two weeks. Apply moisturizer first to buffer it.", timestamp: "2026-05-17T08:45:00Z" },
    ],
  },
  {
    id: "cons-2",
    profileId: "p-mother",
    clinicId: "clinic-2",
    patientName: "Jane Miller",
    patientAge: 54,
    concern: "Anti-aging",
    description: "Deepening wrinkles around eyes and dry skin spots. Looking for a clinical strength regimen.",
    status: "completed",
    doctorId: "doc-2",
    createdAt: "2026-06-10T14:15:00Z",
    uploadedImages: [
      {
        id: "img-4",
        url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600",
        type: "face",
        notes: "Intake photo baseline: forehead creases.",
        uploadedAt: "2026-06-10T14:15:00Z",
      },
    ],
    intakeAnswers: {
      durationMonths: 12,
      currentProducts: ["Over the counter anti-wrinkle cream"],
      mainQuestions: ["Are peptide serums effective?", "Is prescription Tretinoin safe for thin skin?"]
    },
    goals: [
      { id: "g-mother-1", title: "Upload Skin Portrait", completed: true, points: 50 },
      { id: "g-mother-2", title: "Conduct Doctor Video Session", completed: true, points: 100 },
      { id: "g-mother-3", title: "Log Routine 7 days", completed: false, points: 150 }
    ],
    followUps: [
      { id: "f-mother-1", title: "Day 30 Review", triggerDays: 30, status: "scheduled", message: "Reminder: Update your skin passport photo for Dr. Vance to inspect collagen density indexes." }
    ],
    aiSummary: {
      visibleConcerns: ["Rhytids (Wrinkles)", "Epidermal Dehydration", "Minor UV Lentigines"],
      suggestedQuestions: ["Can I combine retinoids with peptides?", "Will a thicker cream clog my pores?"],
      timelineAssessment: "Mild cellular turnover delay consistent with natural aging cycles. Recommend retinol introduction.",
      metrics: { dryness: 65, redness: 25, texture: 40 },
    },
    treatmentPlan: {
      id: "plan-mother",
      phases: [
        { phase: "Phase 1: Hydrate & Strengthen", description: "Introduce hyaluronic acid and ceramide barrier creams." },
        { phase: "Phase 2: Cell Renewal", description: "Introduce Tretinoin 0.025% cream twice a week at night." }
      ],
      routines: [
        {
          id: "r-m-1",
          timeOfDay: "morning",
          productName: "Barrier Restore Cream",
          category: "moisturizer",
          instructions: "Apply to damp skin in the morning.",
          completedDays: []
        },
        {
          id: "r-m-2",
          timeOfDay: "evening",
          productName: "Tretinoin 0.025% Cream",
          category: "treatment",
          instructions: "Apply pea-sized amount at night, twice weekly.",
          completedDays: []
        }
      ],
      medications: [],
      notes: "Ensure daily high-grade SPF application to protect renewed skin layers.",
      updatedAt: "2026-06-11T09:00:00Z"
    },
    progressTimeline: [
      { date: "Jun 10, 2026", title: "Intake Submitted", description: "Intake form submitted under Sarah's family profile.", icon: "Upload" },
      { date: "Jun 11, 2026", title: "Plan Completed by Dr. Vance", description: "Regimen containing Hyaluronic Acid and Tretinoin completed.", icon: "ClipboardList" }
    ],
    messages: [],
  },
  {
    id: "cons-3",
    profileId: "p-child",
    clinicId: "clinic-1",
    patientName: "Leo Miller",
    patientAge: 4,
    concern: "Skin irritation",
    description: "Itchy red eczema flare-up on Leo's wrists and inner elbows. He keeps scratching it at night.",
    status: "pending",
    doctorId: "doc-1",
    createdAt: "2026-07-01T15:20:00Z",
    uploadedImages: [
      {
        id: "img-5",
        url: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&q=80&w=600",
        type: "area",
        notes: "Intake photo eczema: elbow fold red plaques.",
        uploadedAt: "2026-07-01T15:20:00Z",
      },
    ],
    intakeAnswers: {
      durationMonths: 1,
      currentProducts: ["Baby Oatmeal Bath", "Coconut oil cream"],
      mainQuestions: ["Are prescription steroids safe for toddlers?", "How do we prevent scratching?"]
    },
    goals: [
      { id: "g-child-1", title: "Upload Rash Image", completed: true, points: 50 },
      { id: "g-child-2", title: "Clinical Intake Complete", completed: false, points: 100 }
    ],
    followUps: [],
    aiSummary: {
      visibleConcerns: ["Dry Lichenified Plaques", "Atopic Eczema presentation", "Localized Erythema"],
      suggestedQuestions: ["Should we switch to soap-free body wash?", "Will cold compresses relieve itching?"],
      timelineAssessment: "Toddler atopic eczema flare. Visual indicates barrier depletion due to ongoing scratch cycles.",
      metrics: { dryness: 90, redness: 65, texture: 55 },
    },
    progressTimeline: [
      { date: "Jul 01, 2026", title: "Intake Request Filed", description: "Leo's eczema intake submitted by Sarah.", icon: "Upload" },
    ],
    messages: [],
  }
];

const defaultInvoices: Invoice[] = [
  { id: "inv-1", profileId: "p-self", patientName: "Sarah Miller", clinicId: "clinic-1", clinicName: "Downtown Medical Suites", amount: 149, date: "2026-05-15", status: "Paid", services: "Dermatology Intake & AI Analysis Review" },
  { id: "inv-2", profileId: "p-mother", patientName: "Jane Miller", clinicId: "clinic-2", clinicName: "Westside Wellness Center", amount: 199, date: "2026-06-10", status: "Paid", services: "Anti-aging Regimen Formulation & Laser Checkup" },
  { id: "inv-3", profileId: "p-child", patientName: "Leo Miller", clinicId: "clinic-1", clinicName: "Downtown Medical Suites", amount: 149, date: "2026-07-01", status: "Paid", services: "Atopic Eczema Intake Consultation" }
];

const defaultAuditLogs: AuditLog[] = [
  {
    id: "log-1",
    timestamp: "2026-07-02T00:10:00Z",
    user: "Dr. Emily Jenkins",
    role: "doctor",
    action: "IMAGE_ACCESS",
    details: "Accessed uploaded skin images for Patient: Sarah Miller (cons-1)",
    location: "Downtown Medical Suites",
  },
  {
    id: "log-2",
    timestamp: "2026-07-02T00:15:00Z",
    user: "Dr. Emily Jenkins",
    role: "doctor",
    action: "TREATMENT_PLAN_UPDATE",
    details: "Modified prescription details on Consultation: cons-1",
    location: "Downtown Medical Suites",
  },
  {
    id: "log-3",
    timestamp: "2026-07-02T01:10:00Z",
    user: "Sarah Miller (via Web)",
    role: "patient",
    action: "PATIENT_RECORD_VIEW",
    details: "Patient downloaded latest Treatment Plan PDF",
    location: "IP: 192.168.1.42",
  },
];

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>("patient");
  const [clinics, setClinics] = useState<Clinic[]>(defaultClinics);
  const [doctors, setDoctors] = useState<Doctor[]>(defaultDoctors);
  const [consultations, setConsultations] = useState<Consultation[]>(defaultConsultations);
  const [invoices, setInvoices] = useState<Invoice[]>(defaultInvoices);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(defaultAuditLogs);
  const [theme, setThemeState] = useState<"light" | "dark">("light");
  
  const [familyProfiles, setFamilyProfiles] = useState<FamilyProfile[]>(defaultFamilyProfiles);
  const [activeProfileId, setActiveProfileIdState] = useState<string>("p-self");

  // Telederm call state
  const [isCallActive, setIsCallActive] = useState(false);
  const [callRoomId, setCallRoomId] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem("df_role") as UserRole;
    const savedDoctors = localStorage.getItem("df_doctors");
    const savedConsultations = localStorage.getItem("df_consultations");
    const savedInvoices = localStorage.getItem("df_invoices");
    const savedLogs = localStorage.getItem("df_audit_logs");
    const savedTheme = localStorage.getItem("df_theme") as "light" | "dark";
    const savedProfileId = localStorage.getItem("df_active_profile_id");
    const savedProfiles = localStorage.getItem("df_family_profiles");

    if (savedRole) setRoleState(savedRole);
    if (savedDoctors) setDoctors(JSON.parse(savedDoctors));
    if (savedConsultations) setConsultations(JSON.parse(savedConsultations));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    if (savedLogs) setAuditLogs(JSON.parse(savedLogs));
    if (savedProfileId) setActiveProfileIdState(savedProfileId);
    if (savedProfiles) setFamilyProfiles(JSON.parse(savedProfiles));
    if (savedTheme) {
      setThemeState(savedTheme);
      document.documentElement.className = savedTheme === "dark" ? "dark-theme" : "";
    }
  }, []);

  const saveToStorage = (key: string, value: any) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    localStorage.setItem("df_role", newRole);
    logAction("ROLE_SWITCH", `Switched portal view to [${newRole.toUpperCase()}]`);
  };

  const setActiveProfileId = (id: string) => {
    setActiveProfileIdState(id);
    localStorage.setItem("df_active_profile_id", id);
    const profileName = familyProfiles.find(p => p.id === id)?.name || id;
    logAction("PROFILE_SWITCH", `Switched active family skin profile to [${profileName}]`);
  };

  const updateSkinProfile = (profileId: string, skinProfile: SkinProfile) => {
    const updatedProfiles = familyProfiles.map(p => {
      if (p.id === profileId) {
        return { ...p, skinProfile };
      }
      return p;
    });
    setFamilyProfiles(updatedProfiles);
    saveToStorage("df_family_profiles", updatedProfiles);
    logAction("PROFILE_UPDATE", `Updated skin profile details for active relation: ${profileId}`);
  };

  const startVideoCall = (roomId: string) => {
    setIsCallActive(true);
    setCallRoomId(roomId);
    logAction("TELEMED_CALL_START", `Initiated teledermatology video consultation session in Room: ${roomId}`);
  };

  const endVideoCall = () => {
    setIsCallActive(false);
    setCallRoomId(null);
    logAction("TELEMED_CALL_END", `Terminated teledermatology video consultation session`);
  };

  const setTheme = (newTheme: "light" | "dark") => {
    setThemeState(newTheme);
    localStorage.setItem("df_theme", newTheme);
    document.documentElement.className = newTheme === "dark" ? "dark-theme" : "";
  };

  const logAction = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      user: role === "patient" ? "Sarah Miller (Client Portal)" : role === "doctor" ? "Dr. Emily Jenkins" : "Clinic Administrator",
      role,
      action,
      details,
      location: role === "patient" ? "Client IP: 192.168.1.100" : "Clinic Terminal C",
    };

    const updatedLogs = [newLog, ...auditLogs];
    setAuditLogs(updatedLogs);
    saveToStorage("df_audit_logs", updatedLogs);
  };

  const createConsultation = (
    profileId: string,
    concern: Consultation["concern"],
    description: string,
    images: { url: string; type: SkinImage["type"] }[],
    doctorId: string,
    answers: IntakeAnswers
  ) => {
    const doc = doctors.find((d) => d.id === doctorId) || doctors[0];
    const profile = familyProfiles.find((p) => p.id === profileId) || familyProfiles[0];
    
    // AI Pre-screen seeds
    const mockAIOutputs: Record<Consultation["concern"], Consultation["aiSummary"]> = {
      Acne: {
        visibleConcerns: ["Acne Vulgaris", "Post-Inflammatory Erythema", "Elevated Sebum Levels"],
        suggestedQuestions: ["Do you experience flares with dietary changes?", "Are you using any oil-based cosmetics?", "Would a prescription gel be suitable?"],
        timelineAssessment: "Mild to moderate pustule distribution with signs of active skin barrier distress.",
        metrics: { dryness: 40, redness: 60, texture: 65 }
      },
      "Hair loss": {
        visibleConcerns: ["Androgenetic Alopecia", "Follicular miniaturization", "Scalp Erythema"],
        suggestedQuestions: ["Is there a family history of hair loss?", "Have you noticed sudden shedding or gradual thinning?", "Do you feel scalp itching or tenderness?"],
        timelineAssessment: "Gradual vertex thinning consistent with male/female pattern alopecia.",
        metrics: { dryness: 20, redness: 15, texture: 30 }
      },
      Pigmentation: {
        visibleConcerns: ["Solar Lentigines", "Ephelides", "UV induced Hyperpigmentation"],
        suggestedQuestions: ["Do you apply SPF daily, even indoors?", "Have you tried vitamin C or alpha-arbutin?", "Does the pigmentation deepen in summer?"],
        timelineAssessment: "Dermal pigmentation triggered or exacerbated by direct sun exposure.",
        metrics: { dryness: 30, redness: 10, texture: 45 }
      },
      "Skin irritation": {
        visibleConcerns: ["Contact Dermatitis", "Dry Pruritic Patches", "Reactivity"],
        suggestedQuestions: ["Have you introduced new laundry detergents?", "Does scratch relief cream help?", "Is it worse on skin creases?"],
        timelineAssessment: "Localized epidermal inflammation and barrier depletion.",
        metrics: { dryness: 80, redness: 75, texture: 50 }
      },
      "Anti-aging": {
        visibleConcerns: ["Superficial Rhytids", "Dermal Elastosis", "Loss of Firmness"],
        suggestedQuestions: ["Are you using a retinoid or peptide serum?", "How hydrated is your skin daily?", "Are you interested in preventive treatments?"],
        timelineAssessment: "Mild cellular turnover slowdown matching natural aging curves.",
        metrics: { dryness: 50, redness: 10, texture: 55 }
      }
    };

    const newImages: SkinImage[] = images.map((img, i) => ({
      id: `img-new-${Date.now()}-${i}`,
      url: img.url,
      type: img.type,
      notes: "Intake Baseline Photo",
      uploadedAt: new Date().toISOString(),
      aiMarkers: concern === "Acne" ? [
        { x: 40, y: 50, label: "Inflamed Comedone", severity: "medium" },
        { x: 60, y: 55, label: "Papule flare", severity: "low" }
      ] : undefined
    }));

    const newConsId = `cons-new-${Date.now()}`;

    const newCons: Consultation = {
      id: newConsId,
      profileId,
      clinicId: doc.clinicId,
      patientName: profile.name,
      patientAge: profile.age,
      concern,
      description,
      status: "pending",
      doctorId,
      createdAt: new Date().toISOString(),
      uploadedImages: newImages,
      intakeAnswers: answers,
      goals: [
        { id: "g-new-1", title: "Upload Baseline Skin Image", completed: true, points: 50 },
        { id: "g-new-2", title: "Fill Pre-Consultation Survey", completed: true, points: 50 },
        { id: "g-new-3", title: "Attend Dermatologist Session", completed: false, points: 100 },
        { id: "g-new-4", title: "Check off 7 Days Skin Routine", completed: false, points: 150 }
      ],
      followUps: [
        { id: "f-new-1", title: "Day 7 Care Check-in", triggerDays: 7, status: "scheduled", message: "Automated SMS check: How is your skin reacting to the newly suggested daily routines?" },
        { id: "f-new-2", title: "Day 30 Progress Check-in", triggerDays: 30, status: "scheduled", message: "Automated photo alert: Please snap and upload a week 4/month 1 progress photo." }
      ],
      aiSummary: mockAIOutputs[concern],
      progressTimeline: [
        {
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          title: "Intake Prep Submitted",
          description: `Intake questions completed. Assigned to ${doc.name}`,
          icon: "Upload"
        }
      ],
      messages: [
        {
          id: `msg-${Date.now()}-ai`,
          sender: "ai",
          text: `Welcome, ${profile.name.split(" ")[0]}. I've compiled your intake answers for ${doc.name}. Let me know if you need to check ingredient combinations or ask common questions.`,
          timestamp: new Date().toISOString()
        }
      ]
    };

    const updatedCons = [newCons, ...consultations];
    setConsultations(updatedCons);
    saveToStorage("df_consultations", updatedCons);

    // Create billing invoice automatically
    const newInvoice: Invoice = {
      id: `inv-new-${Date.now()}`,
      profileId,
      patientName: profile.name,
      clinicId: doc.clinicId,
      clinicName: clinics.find(c => c.id === doc.clinicId)?.name || "Downtown Medical Suites",
      amount: 149,
      date: new Date().toISOString().split("T")[0],
      status: "Paid",
      services: `${concern} Consultation & Regimen OS Intake`
    };
    const updatedInvoices = [newInvoice, ...invoices];
    setInvoices(updatedInvoices);
    saveToStorage("df_invoices", updatedInvoices);

    logAction("CONSULTATION_REQUEST", `Patient profile [${profile.relation}] requested consultation for ${concern}`);
  };

  const updateTreatmentPlan = (consultationId: string, plan: TreatmentPlan) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId) {
        const timeline = [...cons.progressTimeline];
        const goals = cons.goals.map(g => {
          if (g.id.includes("g-new-3") || g.id === "g-3" || g.id === "g-mother-2") {
            return { ...g, completed: true };
          }
          return g;
        });

        if (!cons.treatmentPlan) {
          timeline.push({
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            title: "Treatment Plan Created",
            description: "Dr. Jenkins assigned active daily routines and treatment plan.",
            icon: "ClipboardList"
          });
        } else {
          timeline.push({
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            title: "Treatment Plan Updated",
            description: "Dr. Jenkins amended active routine items and medications.",
            icon: "Edit"
          });
        }

        return {
          ...cons,
          status: "completed" as const,
          treatmentPlan: plan,
          goals,
          progressTimeline: timeline
        };
      }
      return cons;
    });

    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("TREATMENT_PLAN_UPDATE", `Doctor updated treatment plan on Consultation ID: ${consultationId}`);
  };

  const addProgressPhoto = (consultationId: string, url: string, phase: string, notes?: string) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId) {
        const newPhoto: SkinImage = {
          id: `img-prog-${Date.now()}`,
          url,
          type: "progress",
          notes: notes || `Smart diary progress photo for ${phase}.`,
          uploadedAt: new Date().toISOString()
        };
        
        const goals = cons.goals.map(g => {
          if (g.id === "g-5" || g.id === "g-new-5") {
            return { ...g, completed: true };
          }
          return g;
        });

        const updatedImages = [...cons.uploadedImages, newPhoto];
        const timeline = [
          ...cons.progressTimeline,
          {
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            title: "Diary Photo Logged",
            description: `Logged progress photo for ${phase}. Notes: ${notes || 'None'}`,
            icon: "Camera"
          }
        ];

        return {
          ...cons,
          uploadedImages: updatedImages,
          goals,
          progressTimeline: timeline
        };
      }
      return cons;
    });

    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("PROGRESS_PHOTO_UPLOAD", `Patient uploaded a progress photo for Consultation ID: ${consultationId}`);
  };

  const addMessage = (consultationId: string, message: Omit<Message, "id" | "timestamp">) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId) {
        const newMsg: Message = {
          ...message,
          id: `msg-${Date.now()}`,
          timestamp: new Date().toISOString()
        };
        
        const updatedMsgs = [...cons.messages, newMsg];
        
        if (message.sender === "patient") {
          const aiResponse: Message = {
            id: `msg-${Date.now() + 1}-ai`,
            sender: "ai",
            text: `[Health Assistant Note]: Your message is delivered. Ensure you don't combine retinoids with active peeling agents unless approved by Dr. Emily Jenkins.`,
            timestamp: new Date().toISOString()
          };
          updatedMsgs.push(aiResponse);
        }

        return {
          ...cons,
          messages: updatedMsgs
        };
      }
      return cons;
    });

    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("CHAT_MESSAGE_SENT", `Chat message sent in consultation ${consultationId} by ${message.sender}`);
  };

  const updateConsultationStatus = (consultationId: string, status: Consultation["status"]) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId) {
        const timeline = [...cons.progressTimeline];
        if (status === "reviewing") {
          timeline.push({
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            title: "Dermatologist Review Started",
            description: "Your dermatologist is actively reviewing your intake report.",
            icon: "Eye"
          });
        }
        return {
          ...cons,
          status,
          progressTimeline: timeline
        };
      }
      return cons;
    });

    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("STATUS_CHANGE", `Consultation ID ${consultationId} status changed to ${status}`);
  };

  const toggleRoutineItem = (consultationId: string, routineId: string, date: string) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId && cons.treatmentPlan) {
        const updatedRoutines = cons.treatmentPlan.routines.map((r) => {
          if (r.id === routineId) {
            const hasCompleted = r.completedDays.includes(date);
            const completedDays = hasCompleted
              ? r.completedDays.filter((d) => d !== date)
              : [...r.completedDays, date];
            return { ...r, completedDays };
          }
          return r;
        });

        // Calculate goals completion
        let goals = [...cons.goals];
        const allCompletedLength = updatedRoutines.filter(r => r.completedDays.length > 0).length;
        if (allCompletedLength >= updatedRoutines.length) {
          goals = cons.goals.map(g => {
            if (g.id === "g-4" || g.id.includes("g-new-4") || g.id === "g-mother-3") {
              return { ...g, completed: true };
            }
            return g;
          });
        }

        return {
          ...cons,
          goals,
          treatmentPlan: {
            ...cons.treatmentPlan,
            routines: updatedRoutines
          }
        };
      }
      return cons;
    });

    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("ROUTINE_CHECK", `Routine item checked/unchecked on consultation ${consultationId}`);
  };

  const triggerFollowUp = (consultationId: string, followUpId: string) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId) {
        const updatedFollowUps = cons.followUps.map(f => {
          if (f.id === followUpId) {
            return { ...f, status: "completed" as const };
          }
          return f;
        });

        const timeline = [...cons.progressTimeline];
        const followUp = cons.followUps.find(f => f.id === followUpId);
        timeline.push({
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          title: `Smart Follow-Up: ${followUp?.title}`,
          description: `Triggered clinical notification: "${followUp?.message}"`,
          icon: "CheckCircle"
        });

        const messages = [
          ...cons.messages,
          {
            id: `msg-fup-${Date.now()}`,
            sender: "ai" as const,
            text: `[Smart Automation Alert]: ${followUp?.message}`,
            timestamp: new Date().toISOString()
          }
        ];

        return {
          ...cons,
          followUps: updatedFollowUps,
          progressTimeline: timeline,
          messages
        };
      }
      return cons;
    });

    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("FOLLOWUP_AUTOMATION", `Triggered automated follow up alert ID: ${followUpId}`);
  };

  const toggleGoalCompletion = (consultationId: string, goalId: string) => {
    const updated = consultations.map((cons) => {
      if (cons.id === consultationId) {
        const updatedGoals = cons.goals.map(g => {
          if (g.id === goalId) {
            return { ...g, completed: !g.completed };
          }
          return g;
        });
        return { ...cons, goals: updatedGoals };
      }
      return cons;
    });
    setConsultations(updated);
    saveToStorage("df_consultations", updated);
    logAction("GOAL_CHECK", `Admin toggle goal completed: ${goalId}`);
  };

  return (
    <StateContext.Provider
      value={{
        role,
        setRole,
        clinics,
        doctors,
        consultations,
        auditLogs,
        invoices,
        theme,
        setTheme,
        
        familyProfiles,
        activeProfileId,
        setActiveProfileId,
        updateSkinProfile,

        isCallActive,
        callRoomId,
        startVideoCall,
        endVideoCall,

        createConsultation,
        updateTreatmentPlan,
        addProgressPhoto,
        addMessage,
        updateConsultationStatus,
        logAction,
        toggleRoutineItem,
        triggerFollowUp,
        toggleGoalCompletion
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error("useAppState must be used within a StateProvider");
  }
  return context;
};
