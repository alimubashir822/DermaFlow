"use client";

import React, { useState, useEffect } from "react";
import { useAppState, Consultation, RoutineItem, TreatmentPlan } from "@/context/StateContext";
import { 
  Camera, 
  Sparkles, 
  User, 
  FileText, 
  Trash2, 
  Clock, 
  AlertCircle, 
  Eye, 
  Send,
  Calendar,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  Stethoscope,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  Heart,
  TrendingUp,
  AlertTriangle,
  Receipt
} from "lucide-react";

export default function DoctorDashboard() {
  const { 
    consultations, 
    doctors,
    familyProfiles,
    invoices,
    isCallActive,
    startVideoCall,
    endVideoCall,
    updateTreatmentPlan, 
    updateConsultationStatus, 
    addMessage,
    triggerFollowUp,
    logAction 
  } = useAppState();

  const [activeCaseId, setActiveCaseId] = useState<string>("");
  const [showMarkers, setShowMarkers] = useState(true);
  const [chatInput, setChatInput] = useState("");
  const [filterStatus, setFilterStatus] = useState<Consultation["status"] | "all">("all");
  
  // Doctor Virtual Consultation Room active workflow step
  const [currentStep, setCurrentStep] = useState<"360" | "vision" | "formulate" | "followup">("360");

  // Call timer simulation
  const [secsElapsed, setSecsElapsed] = useState(0);

  // Plan creation local form state
  const [phases, setPhases] = useState<{ phase: string; description: string }[]>([]);
  const [routines, setRoutines] = useState<Omit<RoutineItem, "completedDays">[]>([]);
  const [medications, setMedications] = useState<TreatmentPlan["medications"]>([]);
  const [clinicalNotes, setClinicalNotes] = useState("");

  // Plan item inputs
  const [newPhaseTitle, setNewPhaseTitle] = useState("");
  const [newPhaseDesc, setNewPhaseDesc] = useState("");
  const [newRoutineName, setNewRoutineName] = useState("");
  const [newRoutineCategory, setNewRoutineCategory] = useState<RoutineItem["category"]>("cleanser");
  const [newRoutineTime, setNewRoutineTime] = useState<RoutineItem["timeOfDay"]>("both");
  const [newRoutineInst, setNewRoutineInst] = useState("");
  const [newMedName, setNewMedName] = useState("");
  const [newMedDosage, setNewMedDosage] = useState("");
  const [newMedFreq, setNewMedFreq] = useState("");
  const [newMedInst, setNewMedInst] = useState("");

  const activeCase = consultations.find(c => c.id === activeCaseId) || consultations[0];

  useEffect(() => {
    logAction("DOCTOR_DASHBOARD_ACCESS", "Dr. Emily Jenkins logged into Clinician OS");
  }, []);

  // When active case changes, load its existing treatment plan (if any) to local forms, and audit-log access
  useEffect(() => {
    if (activeCase) {
      setActiveCaseId(activeCase.id);
      
      // Log image access as patient data view audit
      logAction("IMAGE_ACCESS", `Dr. Emily Jenkins opened case file: ${activeCase.patientName} (${activeCase.concern})`);

      // Set status to reviewing if it was pending
      if (activeCase.status === "pending") {
        updateConsultationStatus(activeCase.id, "reviewing");
      }

      if (activeCase.treatmentPlan) {
        setPhases(activeCase.treatmentPlan.phases);
        setRoutines(activeCase.treatmentPlan.routines);
        setMedications(activeCase.treatmentPlan.medications);
        setClinicalNotes(activeCase.treatmentPlan.notes);
      } else {
        // Preset some defaults to make drafting fast for doctors
        setPhases([
          { phase: "Phase 1: Calm Inflammation (Weeks 1-4)", description: "Calm active skin flare-ups and rehydrate lipid barriers." },
        ]);
        setRoutines([
          { id: "dr-1", timeOfDay: "both", productName: "Gentle Hydrating Cleanser", category: "cleanser", instructions: "Wash face gently twice daily. Pat dry." }
        ]);
        setMedications([]);
        setClinicalNotes("");
      }
    }
  }, [activeCaseId]);

  // Handle telederm session timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setSecsElapsed(prev => prev + 1);
      }, 1000);
    } else {
      setSecsElapsed(0);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  if (!activeCase) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle className="w-12 h-12 text-slate-350 animate-pulse" />
        <h3 className="text-lg font-bold mt-4">No active patients in queue</h3>
        <p className="text-xs text-slate-400">Check filters or wait for new intakes</p>
      </div>
    );
  }

  // Active family profile detail
  const patientProfile = familyProfiles.find(p => p.id === activeCase.profileId);
  const patientInvoices = invoices.filter(i => i.profileId === activeCase.profileId);

  // Filtered consultations
  const filteredCases = consultations.filter(c => {
    if (filterStatus === "all") return true;
    return c.status === filterStatus;
  });

  const handleSaveTreatmentPlan = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add completed days back for model matching
    const routinesToSave: RoutineItem[] = routines.map(r => ({
      ...r,
      completedDays: activeCase.treatmentPlan?.routines.find(x => x.id === r.id)?.completedDays || []
    }));

    const completePlan: TreatmentPlan = {
      id: activeCase.treatmentPlan?.id || `plan-${Date.now()}`,
      phases,
      routines: routinesToSave,
      medications,
      notes: clinicalNotes,
      updatedAt: new Date().toISOString()
    };

    updateTreatmentPlan(activeCase.id, completePlan);
    alert(`Treatment Plan assigned to ${activeCase.patientName}! Status moved to Completed.`);
  };

  const handleAddPhase = () => {
    if (!newPhaseTitle || !newPhaseDesc) return;
    setPhases([...phases, { phase: newPhaseTitle, description: newPhaseDesc }]);
    setNewPhaseTitle("");
    setNewPhaseDesc("");
  };

  const handleRemovePhase = (index: number) => {
    setPhases(phases.filter((_, i) => i !== index));
  };

  const handleAddRoutine = () => {
    if (!newRoutineName) return;
    setRoutines([
      ...routines,
      {
        id: `r-loc-${Date.now()}`,
        productName: newRoutineName,
        category: newRoutineCategory,
        timeOfDay: newRoutineTime,
        instructions: newRoutineInst
      }
    ]);
    setNewRoutineName("");
    setNewRoutineInst("");
  };

  const handleRemoveRoutine = (id: string) => {
    setRoutines(routines.filter(r => r.id !== id));
  };

  const handleAddMed = () => {
    if (!newMedName) return;
    setMedications([
      ...medications,
      {
        name: newMedName,
        dosage: newMedDosage,
        frequency: newMedFreq,
        instructions: newMedInst
      }
    ]);
    setNewMedName("");
    setNewMedDosage("");
    setNewMedFreq("");
    setNewMedInst("");
  };

  const handleRemoveMed = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleDoctorSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    addMessage(activeCase.id, {
      sender: "doctor",
      text: chatInput
    });
    setChatInput("");
  };

  // AI Copilot Suggestion Compiler
  const getAICopilotBriefing = () => {
    switch (activeCase.concern) {
      case "Acne":
        return {
          clinicalSuggestion: "Moderate papulopustular acne. Highly responsive to combination topical retinoid (Adapalene) paired with oral tetracycline class antibiotics (Doxycycline). Warn patient of initial purge cycles and UV sensitivity.",
          contraindication: "Avoid combining Benzoyl Peroxide with Tretinoin in the same routine phase due to chemical oxidation. Buffer retinoids with hyaluronic moisturizers.",
          suggestedProducts: ["Gentle Hydrating Cleanser", "Adapalene 0.1% Gel", "Niacinamide barrier repair", "SPF 50"]
        };
      case "Skin irritation":
        return {
          clinicalSuggestion: "Dry scaling consistent with mild atopic eczema. Emphasize soap-free cleansers. A short 7-day course of topical hydrocortisone (1%) may be considered for flare control, followed by thick barrier balms.",
          contraindication: "Avoid salicylic acid or mechanical scrubs in affected zones to protect compromised lipid layers.",
          suggestedProducts: ["Oatmeal Wash", "Ceramide Cream", "1% Hydrocortisone Cream", "Petroleum protectant"]
        };
      case "Pigmentation":
        return {
          clinicalSuggestion: "UV induced solar lentigines. Topical tyrosinase inhibitors (Cysteamine, Hydroquinone, or high-strength Vitamin C) show high efficacy. Daily broad-spectrum inorganic SPF is mandatory.",
          contraindication: "Avoid peeling acids if skin barrier dryness index exceeds 60% to avoid post-inflammatory hyperpigmentation flares.",
          suggestedProducts: ["Vitamin C 15% Serum", "Alpha Arbutin 2%", "Mineral sunscreen SPF 50"]
        };
      default:
        return {
          clinicalSuggestion: "General skin aging or texture repair. Regulate keratinization cycle with Tretinoin (0.025%) and peptide serums to optimize collagen density.",
          contraindication: "Advise patient to introduce retinoids gradually (2x weekly) to buffer irritation indices.",
          suggestedProducts: ["Tretinoin 0.025% Cream", "Peptide Serum", "Ceramide moisturizer", "Daily SPF"]
        };
    }
  };

  const aiCopilot = getAICopilotBriefing();

  return (
    <div className="space-y-6 sm:space-y-8 font-sans">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold text-sky-500 uppercase tracking-wider font-mono">Clinical Care cockpit</span>
          <h2 className="text-2xl font-black mt-0.5 tracking-tight">Dermatologist Room Desk</h2>
        </div>

        {/* Video Call status indicator */}
        <div className="flex items-center gap-3 flex-wrap">
          {isCallActive ? (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold font-sans">
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Call Room Active: {formatTimer(secsElapsed)}</span>
              <button 
                onClick={endVideoCall}
                className="ml-2 font-bold px-2 py-0.5 bg-rose-500 text-white rounded text-[10px] cursor-pointer hover:bg-rose-600 transition-all"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              onClick={() => startVideoCall("room-sarah")}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-md shadow-sky-500/10 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>Launch Video Consult Call</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8 items-start">
        
        {/* Pane 1: Patient Queue */}
        <div className="md:col-span-1 xl:col-span-1 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-4 space-y-4 shadow-sm h-auto md:h-[480px] xl:h-[720px] flex flex-col">
          <div className="flex justify-between items-center pb-2 border-b border-card-border">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Patient Queue</span>
            <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">
              {filteredCases.length} Cases
            </span>
          </div>

          <div className="flex gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
            {(["all", "pending", "reviewing", "completed"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`flex-1 text-[9px] font-bold py-1.5 rounded-lg capitalize transition-all cursor-pointer ${
                  filterStatus === status 
                    ? "bg-white dark:bg-dark-card shadow text-foreground" 
                    : "text-slate-500 hover:text-slate-750"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 text-xs">
            {filteredCases.length === 0 ? (
              <div className="py-20 text-center text-slate-400 font-normal">
                <span>No matching patients</span>
              </div>
            ) : (
              filteredCases.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setActiveCaseId(c.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer text-left text-xs space-y-1.5 ${
                    activeCase.id === c.id
                      ? "bg-sky-500/10 border-sky-500/30 ring-1 ring-sky-500/20"
                      : "bg-slate-50 dark:bg-slate-900/60 border-card-border hover:bg-slate-100"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-foreground truncate block max-w-[125px]">{c.patientName}</span>
                    <span className="text-[9px] text-slate-400 font-mono">Age: {c.patientAge}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-500">
                    <span className="font-semibold">{c.concern}</span>
                    <span className={`text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.25 rounded ${
                      c.status === "completed" 
                        ? "bg-emerald-500/10 text-brand-emerald" 
                        : c.status === "reviewing"
                        ? "bg-sky-500/10 text-sky-500"
                        : "bg-amber-500/10 text-amber-500"
                    }`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pane 2: Middle consultation tabs */}
        <div className="md:col-span-1 xl:col-span-2 space-y-6">
          
          {/* Tabs header — scrollable on mobile */}
          <div className="tab-nav-scroll bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-card-border font-sans text-xs">
            {[
              { id: "360", label: "360° View", icon: User },
              { id: "vision", label: "Skin Diaries", icon: Eye },
              { id: "formulate", label: "Formulation", icon: Stethoscope },
              { id: "followup", label: "Follow-ups", icon: Clock }
            ].map((step) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id as any)}
                className={`shrink-0 text-xs font-bold px-3 sm:px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  currentStep === step.id 
                    ? "bg-white dark:bg-dark-card shadow text-foreground" 
                    : "text-slate-500 hover:text-slate-750"
                }`}
              >
                <step.icon className="w-3.5 h-3.5 shrink-0" />
                <span>{step.label}</span>
              </button>
            ))}
          </div>

          {/* Tab contents */}
          
          {/* Tab 360 View */}
          {currentStep === "360" && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6 animate-in fade-in duration-200 text-xs">
              <div className="flex justify-between items-center pb-3 border-b border-card-border">
                <h3 className="text-sm font-bold text-foreground">Patient 360° Clinical Registry</h3>
                <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded">Intake Brief</span>
              </div>

              {patientProfile ? (
                <div className="space-y-6 leading-relaxed">
                  
                  {/* Skin profile tags details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-card-border">
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">Skin Type Category</span>
                      <span className="font-bold text-foreground text-sm capitalize">{patientProfile.skinProfile.skinType}</span>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-card-border">
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">Sensitivities / Allergies</span>
                      <span className="font-bold text-rose-500">{patientProfile.skinProfile.allergies}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl">
                      <span className="text-[9px] text-slate-400 block">Stress Level</span>
                      <span className="font-bold text-foreground block mt-0.5 capitalize">{patientProfile.skinProfile.lifestyle.stress}</span>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl">
                      <span className="text-[9px] text-slate-400 block">Sleep Pattern</span>
                      <span className="font-bold text-foreground block mt-0.5">{patientProfile.skinProfile.lifestyle.sleepHours} hrs / night</span>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl">
                      <span className="text-[9px] text-slate-400 block">Previous Treatments</span>
                      <span className="font-bold text-foreground block mt-0.5 truncate" title={patientProfile.skinProfile.previousTreatments}>
                        {patientProfile.skinProfile.previousTreatments}
                      </span>
                    </div>
                  </div>

                  {/* Preconsult questions */}
                  {activeCase.intakeAnswers && (
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-card-border space-y-2">
                      <span className="text-[10px] text-slate-400 font-bold block mb-1 uppercase tracking-wider">Patient Primary Inquiries</span>
                      <ul className="list-decimal list-inside text-slate-650 dark:text-slate-350 space-y-1 font-medium">
                        {activeCase.intakeAnswers.mainQuestions.map((q, idx) => (
                          <li key={idx} className="leading-normal">{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Patient payment records */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Payment and Invoice Logs</span>
                    <div className="space-y-2">
                      {patientInvoices.map((inv) => (
                        <div key={inv.id} className="p-3 border border-card-border rounded-xl bg-slate-50 dark:bg-slate-900 flex justify-between items-center leading-none">
                          <div className="flex gap-2 items-center">
                            <span className="font-bold text-foreground">{inv.services}</span>
                            <span className="text-[8px] bg-emerald-500/10 text-brand-emerald font-semibold px-2 py-0.5 rounded-full">
                              {inv.status}
                            </span>
                          </div>
                          <span className="font-extrabold text-foreground">${inv.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="py-12 text-center text-slate-400">
                  <User className="w-8 h-8 mx-auto opacity-50 mb-2" />
                  <span>No skin profile answers recorded yet.</span>
                </div>
              )}
            </div>
          )}

          {/* Tab Skin Diaries Analysis */}
          {currentStep === "vision" && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-4 animate-in fade-in duration-200 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-card-border">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Skin Diaries & Comparative Gallery</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Toggle markers overlays or browse daily progress photos</p>
                </div>
                <button
                  onClick={() => setShowMarkers(!showMarkers)}
                  className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                    showMarkers ? "bg-brand-emerald/10 border-brand-emerald text-brand-emerald" : "bg-slate-50 border-card-border text-slate-500"
                  }`}
                >
                  {showMarkers ? "Hide AI Markers" : "Show AI Markers"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeCase.uploadedImages.map((img) => (
                  <div key={img.id} className="relative border border-card-border rounded-xl overflow-hidden bg-slate-900 flex flex-col">
                    <div className="aspect-video relative bg-slate-950">
                      <img src={img.url} className="w-full h-full object-cover" />
                      
                      {/* Coordinates */}
                      {showMarkers && img.aiMarkers && img.aiMarkers.map((marker, idx) => (
                        <div
                          key={idx}
                          className="absolute group"
                          style={{ top: `${marker.y}%`, left: `${marker.x}%` }}
                        >
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-white bg-rose-500 animate-ping absolute -top-1.5 -left-1.5 opacity-75" />
                          <span className="w-3 h-3 rounded-full border border-white bg-rose-500 absolute -top-1 -left-1" />
                          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-950 text-white text-[9px] font-bold p-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all border border-white/10 z-10">
                            {marker.label} ({marker.severity})
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-900 leading-normal border-t border-card-border">
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                        <span className="font-semibold uppercase">{img.type}</span>
                        <span>{new Date(img.uploadedAt).toLocaleDateString()}</span>
                      </div>
                      <p className="font-bold text-foreground mt-1.5 leading-relaxed">{img.notes || 'Diary progress log note.'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab Regimen Formulation */}
          {currentStep === "formulate" && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6 animate-in fade-in duration-200 text-xs">
              <div className="pb-3 border-b border-card-border flex justify-between items-center">
                <h3 className="text-sm font-bold text-foreground">Regimen Treatment Builder</h3>
                <span className="text-[9px] bg-sky-500/10 text-sky-600 px-2 py-0.5 rounded font-mono">OS Engine</span>
              </div>

              <form onSubmit={handleSaveTreatmentPlan} className="space-y-6">
                
                {/* Regimen phases */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block border-b border-card-border/50 pb-1">1. Regimen Phases</span>
                  <div className="space-y-2">
                    {phases.map((p, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl flex justify-between items-center">
                        <div>
                          <span className="font-bold text-foreground">{p.phase}</span>
                          <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">{p.description}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemovePhase(idx)}
                          className="text-rose-500 hover:bg-rose-500/10 p-1 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-card-border space-y-2">
                    <input
                      type="text"
                      value={newPhaseTitle}
                      onChange={(e) => setNewPhaseTitle(e.target.value)}
                      placeholder="Phase name"
                      className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newPhaseDesc}
                      onChange={(e) => setNewPhaseDesc(e.target.value)}
                      placeholder="Objective..."
                      className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddPhase}
                      className="w-full py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-bold"
                    >
                      Add Phase
                    </button>
                  </div>
                </div>

                {/* routines */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block border-b border-card-border/50 pb-1">2. Skincare Routines</span>
                  <div className="space-y-2">
                    {routines.map((r) => (
                      <div key={r.id} className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl flex justify-between items-center">
                        <div>
                          <div className="flex gap-1 items-center">
                            <span className="text-[8px] bg-sky-500/15 text-sky-650 font-bold px-1 rounded uppercase">{r.timeOfDay}</span>
                            <span className="font-bold text-foreground">{r.productName}</span>
                          </div>
                          <span className="text-[10px] text-slate-500 mt-0.5 block leading-tight">{r.instructions}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveRoutine(r.id)}
                          className="text-rose-500 hover:bg-rose-500/10 p-1 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-card-border space-y-2">
                    <div className="grid grid-cols-2 gap-1.5">
                      <select
                        value={newRoutineCategory}
                        onChange={(e) => setNewRoutineCategory(e.target.value as any)}
                        className="bg-white dark:bg-dark-card border border-card-border rounded-lg p-1.5"
                      >
                        <option value="cleanser">Cleanser</option>
                        <option value="treatment">Treatment</option>
                        <option value="moisturizer">Moisturizer</option>
                        <option value="sunscreen">Sunscreen</option>
                      </select>

                      <select
                        value={newRoutineTime}
                        onChange={(e) => setNewRoutineTime(e.target.value as any)}
                        className="bg-white dark:bg-dark-card border border-card-border rounded-lg p-1.5"
                      >
                        <option value="morning">Morning</option>
                        <option value="evening">Evening</option>
                        <option value="both">Both</option>
                      </select>
                    </div>

                    <input
                      type="text"
                      value={newRoutineName}
                      onChange={(e) => setNewRoutineName(e.target.value)}
                      placeholder="Product name"
                      className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newRoutineInst}
                      onChange={(e) => setNewRoutineInst(e.target.value)}
                      placeholder="Instructions..."
                      className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddRoutine}
                      className="w-full py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-bold"
                    >
                      Add Routine Item
                    </button>
                  </div>
                </div>

                {/* Oral meds */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-700 dark:text-slate-200 block border-b border-card-border/50 pb-1">3. Prescribed Medications</span>
                  <div className="space-y-2">
                    {medications.map((m, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl flex justify-between items-center">
                        <div>
                          <span className="font-bold text-foreground">{m.name} ({m.dosage})</span>
                          <span className="text-[10px] text-slate-500 block">{m.frequency} — {m.instructions}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveMed(idx)}
                          className="text-rose-500 hover:bg-rose-500/10 p-1 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-card-border space-y-2">
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        value={newMedName}
                        onChange={(e) => setNewMedName(e.target.value)}
                        placeholder="Medication name"
                        className="bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newMedDosage}
                        onChange={(e) => setNewMedDosage(e.target.value)}
                        placeholder="Dosage"
                        className="bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        value={newMedFreq}
                        onChange={(e) => setNewMedFreq(e.target.value)}
                        placeholder="Frequency"
                        className="bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newMedInst}
                        onChange={(e) => setNewMedInst(e.target.value)}
                        placeholder="Special instructions..."
                        className="bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddMed}
                      className="w-full py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-bold"
                    >
                      Add Prescription
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200">4. Clinical Notes</label>
                  <textarea
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    rows={3}
                    placeholder="Notes..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl p-3 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-brand-teal to-brand-emerald text-white rounded-xl font-bold shadow-lg shadow-teal-500/10 cursor-pointer"
                >
                  Sign & Save Regimen Plan
                </button>
              </form>
            </div>
          )}

          {/* Tab Follow-up rules */}
          {currentStep === "followup" && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6 animate-in fade-in duration-200 text-xs">
              <div className="flex justify-between items-center pb-3 border-b border-card-border">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Follow-Up Automations</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Trigger follow-ups directly to simulate active patient care notifications</p>
                </div>
                <span className="text-[9px] bg-emerald-500/10 text-brand-emerald px-2 py-0.5 rounded font-mono">Engine</span>
              </div>

              <div className="space-y-4">
                {activeCase.followUps.length === 0 ? (
                  <div className="py-12 text-center text-slate-400">
                    <Clock className="w-8 h-8 mx-auto opacity-50 mb-2" />
                    <span>No follow-up automation rules created for this intake. Complete the treatment plan formulation first.</span>
                  </div>
                ) : (
                  activeCase.followUps.map((f) => (
                    <div 
                      key={f.id} 
                      className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                        f.status === "completed" 
                          ? "bg-slate-100 dark:bg-slate-900 border-card-border opacity-70" 
                          : "bg-emerald-500/5 border-emerald-500/20"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-foreground text-xs">{f.title} (Day {f.triggerDays})</span>
                          <span className={`text-[8px] px-1.5 py-0.25 rounded font-bold font-mono ${
                            f.status === "completed" ? "bg-slate-205 text-slate-500" : "bg-brand-emerald text-white"
                          }`}>
                            {f.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-slate-500 font-normal leading-relaxed">{f.message}</p>
                      </div>

                      {f.status !== "completed" && (
                        <button
                          onClick={() => {
                            triggerFollowUp(activeCase.id, f.id);
                            alert(`Follow up "${f.title}" pushed. Notification and chat details synced!`);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-brand-emerald hover:opacity-95 text-white font-bold transition-all shrink-0 cursor-pointer text-[10px]"
                        >
                          Trigger Now
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

        {/* Pane 3: Right AI Copilot & Chat (1 Column) */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* AI Copilot */}
          <div className="bg-gradient-to-tr from-sky-500/5 via-brand-teal/5 to-transparent border border-card-border rounded-2xl p-5 shadow-sm space-y-4 text-xs leading-relaxed">
            <div className="flex items-center gap-1.5 border-b border-card-border pb-2.5">
              <Sparkles className="w-4.5 h-4.5 text-sky-500 animate-pulse" />
              <span className="font-extrabold text-foreground text-xs uppercase tracking-wider">Clinician AI Copilot</span>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Suggested Formulation</span>
                <p className="text-slate-650 dark:text-slate-350 font-normal">{aiCopilot.clinicalSuggestion}</p>
              </div>

              <div className="space-y-1 p-2.5 bg-rose-500/5 border border-rose-500/10 rounded-lg text-rose-800 dark:text-rose-455">
                <div className="flex gap-1.5 items-center font-bold text-[9px] uppercase tracking-wider">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Contraindications</span>
                </div>
                <p className="font-normal mt-0.5 leading-normal">{aiCopilot.contraindication}</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Protocol products</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {aiCopilot.suggestedProducts.map((p, idx) => (
                    <span key={idx} className="bg-sky-500/10 text-sky-600 dark:text-sky-400 text-[10px] px-2 py-0.5 rounded font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* chat messages */}
          <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm h-[380px] flex flex-col">
            <div className="pb-3 border-b border-card-border flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sky-500" />
                <span className="text-xs font-bold text-foreground">Communication Channel</span>
              </div>
              <span className="text-[9px] bg-sky-500/10 text-sky-500 font-semibold px-2 py-0.5 rounded">Active Chat</span>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 text-xs text-left">
              {activeCase.messages.filter(m => m.sender !== "ai").map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 max-w-[85%] ${
                    msg.sender === "doctor" 
                      ? "ml-auto flex-row-reverse" 
                      : "mr-auto"
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold font-mono ${
                    msg.sender === "doctor" ? "bg-sky-500/20 text-sky-600" : "bg-emerald-500/20 text-emerald-600"
                  }`}>
                    {msg.sender === "doctor" ? "EJ" : "SM"}
                  </div>
                  
                  <div className={`p-3 rounded-xl border leading-relaxed ${
                    msg.sender === "doctor"
                      ? "bg-sky-500 text-white border-sky-500"
                      : "bg-slate-550 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-card-border"
                  }`}>
                    <p className="font-normal">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleDoctorSendChat} className="border-t border-card-border pt-3 flex gap-2 shrink-0">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type clinician instruction..."
                className="flex-1 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-4 py-2 text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-sky-500 text-white hover:bg-sky-600 shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
