"use client";

import React, { useState, useEffect } from "react";
import { useAppState, Consultation, SkinImage, IntakeAnswers, SkinProfile } from "@/context/StateContext";
import { 
  Camera, 
  Sparkles, 
  Clock, 
  FileText, 
  ClipboardList, 
  Send, 
  Plus, 
  Upload, 
  CheckCircle, 
  AlertTriangle, 
  Calendar,
  MessageSquare,
  TrendingUp,
  Sliders,
  BellRing,
  BookOpen,
  Award,
  Layers,
  Heart,
  PlusCircle,
  HelpCircle,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  CreditCard,
  CheckCircle2,
  FileCheck,
  User
} from "lucide-react";

export default function PatientDashboard() {
  const { 
    consultations, 
    doctors, 
    activeProfileId,
    familyProfiles,
    invoices,
    isCallActive,
    callRoomId,
    startVideoCall,
    endVideoCall,
    createConsultation, 
    addProgressPhoto, 
    addMessage, 
    toggleRoutineItem,
    updateSkinProfile,
    logAction
  } = useAppState();

  // Selected consultation based on active family profile
  const profileConsultations = consultations.filter(c => c.profileId === activeProfileId);
  const [selectedConsId, setSelectedConsId] = useState<string>("");
  const activeConsultation = profileConsultations.find(c => c.id === selectedConsId) || profileConsultations[0];

  const [activeTab, setActiveTab] = useState<"passport" | "profile" | "consult" | "routine" | "coach" | "billing">("passport");
  
  // Skin Profile Form state
  const [skinType, setSkinType] = useState<SkinProfile["skinType"]>("combination");
  const [allergies, setAllergies] = useState("");
  const [prevTreatments, setPrevTreatments] = useState("");
  const [diet, setDiet] = useState("");
  const [sleepHours, setSleepHours] = useState(7);
  const [stress, setStress] = useState<SkinProfile["lifestyle"]["stress"]>("medium");

  // Intake Prep state
  const [concern, setConcern] = useState<Consultation["concern"]>("Acne");
  const [description, setDescription] = useState("");
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [uploadUrl, setUploadUrl] = useState("");
  const [intakeDuration, setIntakeDuration] = useState<number>(3);
  const [intakeProducts, setIntakeProducts] = useState("");
  const [intakeQuestions, setIntakeQuestions] = useState("");

  // Progress photo / Diary state
  const [progressPhotoUrl, setProgressPhotoUrl] = useState("");
  const [progressPhase, setProgressPhase] = useState("Week 4 Progress");
  const [diaryNotes, setDiaryNotes] = useState("");
  const [showProgressModal, setShowProgressModal] = useState(false);

  // Ingredient compatibility inputs
  const [ing1, setIng1] = useState("Retinol");
  const [ing2, setIng2] = useState("Vitamin C");
  const [compatReport, setCompatReport] = useState<{ status: "danger" | "warning" | "success"; text: string } | null>(null);

  // Chat message state
  const [chatInput, setChatInput] = useState("");

  // Call timer simulation
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  const currentProfile = familyProfiles.find(p => p.id === activeProfileId) || familyProfiles[0];

  useEffect(() => {
    if (activeConsultation) {
      setSelectedConsId(activeConsultation.id);
    } else {
      setSelectedConsId("");
    }
  }, [activeProfileId, consultations]);

  useEffect(() => {
    // Populate profile form state when profile switches
    if (currentProfile) {
      setSkinType(currentProfile.skinProfile.skinType);
      setAllergies(currentProfile.skinProfile.allergies);
      setPrevTreatments(currentProfile.skinProfile.previousTreatments);
      setDiet(currentProfile.skinProfile.lifestyle.diet);
      setSleepHours(currentProfile.skinProfile.lifestyle.sleepHours);
      setStress(currentProfile.skinProfile.lifestyle.stress);
    }
  }, [activeProfileId]);

  // Handle telederm session timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    } else {
      setSecondsElapsed(0);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: SkinProfile = {
      skinType,
      concerns: currentProfile.skinProfile.concerns,
      allergies,
      previousTreatments: prevTreatments,
      lifestyle: { stress, diet, sleepHours }
    };
    updateSkinProfile(activeProfileId, updated);
    alert("Skin profile successfully updated in your permanent identity!");
  };

  // Demo images list helper
  const demoSkinUrls = [
    { name: "Acne Intake Profile", url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600" },
    { name: "Week 4 Progress Check", url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600" },
    { name: "Sun Spot Intake Profile", url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600" },
    { name: "Dry Eczema Wrists", url: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&q=80&w=600" }
  ];

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !selectedDoctorId) {
      alert("Please supply intake description and choose a Dermatologist.");
      return;
    }

    const imgUrl = uploadUrl || demoSkinUrls[0].url;
    const currentProductsList = intakeProducts.split(",").map(p => p.trim()).filter(Boolean);
    const mainQuestionsList = intakeQuestions.split("\n").map(q => q.trim()).filter(Boolean);

    const answers: IntakeAnswers = {
      durationMonths: intakeDuration,
      currentProducts: currentProductsList.length > 0 ? currentProductsList : ["None"],
      mainQuestions: mainQuestionsList.length > 0 ? mainQuestionsList : ["General skin routine validation."]
    };

    createConsultation(
      activeProfileId,
      concern,
      description,
      [{ url: imgUrl, type: "face" }],
      selectedDoctorId,
      answers
    );

    setDescription("");
    setIntakeProducts("");
    setIntakeQuestions("");
    setUploadUrl("");
    setActiveTab("passport");
    alert("Intake request submitted! Invoice generated. Telemetry analyzed by pre-screener.");
  };

  const handleProgressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!progressPhotoUrl || !activeConsultation) return;
    addProgressPhoto(activeConsultation.id, progressPhotoUrl, progressPhase, diaryNotes);
    setProgressPhotoUrl("");
    setDiaryNotes("");
    setShowProgressModal(false);
    alert("Smart skin diary entry logged!");
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeConsultation) return;
    addMessage(activeConsultation.id, {
      sender: "patient",
      text: chatInput
    });
    setChatInput("");
  };

  const checkProductCompatibility = (e: React.FormEvent) => {
    e.preventDefault();
    const item1 = ing1.toLowerCase().trim();
    const item2 = ing2.toLowerCase().trim();

    if ((item1.includes("retinol") && item2.includes("vitamin c")) || 
        (item2.includes("retinol") && item1.includes("vitamin c"))) {
      setCompatReport({
        status: "warning",
        text: "Avoid simultaneous application. Retinol functions best at a pH of 5.5-6.0, whereas Vitamin C requires an acidic pH (3.5 or less) to penetrate. Using them together offsets their efficacy. Recommendation: Apply Vitamin C in the morning and Retinol at night."
      });
    } else if ((item1.includes("retinol") && item2.includes("salicylic")) || 
               (item2.includes("retinol") && item1.includes("salicylic")) ||
               (item1.includes("tretinoin") && item2.includes("glycolic")) ||
               (item2.includes("tretinoin") && item1.includes("glycolic"))) {
      setCompatReport({
        status: "danger",
        text: "High risk of irritation! Exfoliating acids (BHA/AHA) paired with strong retinoids can deplete your skin barrier, leading to contact dermatitis, dryness, and severe redness. Recommendation: Cycle application days (Skin Cycling) or consult your clinician."
      });
    } else if ((item1.includes("niacinamide") && item2.includes("salicylic")) || 
               (item2.includes("niacinamide") && item1.includes("salicylic")) ||
               (item1.includes("hyaluronic") && item2.includes("retinol")) ||
               (item2.includes("hyaluronic") && item1.includes("retinol"))) {
      setCompatReport({
        status: "success",
        text: "Highly compatible synergy! One ingredient calms the skin barrier while the other works on cellular turnover or congestion. Hyaluronic acid hydrates, shielding skin from retinol-induced dryness. You can use these together in the same routine phase safely."
      });
    } else {
      setCompatReport({
        status: "success",
        text: "No major chemical conflict identified in clinical databases. Cleanse face first, apply thinner watery serums first, then apply thicker barrier moisturizers last."
      });
    }
  };

  const todayDateString = new Date().toISOString().split("T")[0];

  const getBeforeAfterReport = () => {
    if (!activeConsultation) return null;
    const images = activeConsultation.uploadedImages;
    const baseline = images.find(img => img.type === "face" || img.type === "area");
    const progress = images.find(img => img.type === "progress");
    
    if (!baseline || !progress) return null;

    return {
      baselineUrl: baseline.url,
      progressUrl: progress.url,
      assessment: "AI Telemetry report: Visible papules down 45%. Dryness index reduced by 15% due to Niacinamide compliance. Redness area decreased by 20% along Cheek contours.",
      score: 82
    };
  };

  const beforeAfterReport = getBeforeAfterReport();

  return (
    <div className="space-y-6 sm:space-y-8 font-sans relative">
      
      {/* 📞 Teledermatology Video Consultation Room Overlay */}
      {isCallActive && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl md:rounded-3xl w-full max-w-5xl telederm-room shadow-2xl overflow-hidden text-white font-sans">
            
            {/* Left: Video Streams Grid */}
            <div className="flex-1 p-6 flex flex-col justify-between relative bg-slate-950">
              
              {/* Call Top Header */}
              <div className="flex justify-between items-center z-10">
                <div className="bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-xs font-semibold">Telederm Consultation Room</span>
                </div>
                <div className="bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800 font-mono text-xs font-semibold">
                  Timer: {formatTimer(secondsElapsed)}
                </div>
              </div>

              {/* Main Camera view: Clinician Feed */}
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600" 
                  alt="Doctor Stream" 
                  className="w-full h-full object-cover opacity-80"
                />
                
                {/* Doctor name display overlay */}
                <div className="absolute bottom-6 left-6 bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl">
                  <span className="text-xs font-bold block">Dr. Emily Jenkins</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Downtown Medical Suites</span>
                </div>

                {/* Self Feed Thumb overlay */}
                <div className="absolute top-20 right-6 w-32 md:w-44 aspect-video bg-slate-950 border-2 border-slate-850 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                    <User className="w-8 h-8 text-slate-600 animate-pulse" />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-slate-950/60 px-1.5 py-0.5 rounded text-[8px]">
                    Sarah Miller (You)
                  </div>
                </div>
              </div>

              {/* Control Bar buttons at bottom */}
              <div className="flex justify-center items-center gap-3.5 z-10 mt-auto pt-6">
                <button className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-full transition-all cursor-pointer">
                  <Mic className="w-5 h-5 text-white" />
                </button>
                <button className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-full transition-all cursor-pointer">
                  <Video className="w-5 h-5 text-white" />
                </button>
                <button className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-full transition-all cursor-pointer">
                  <Monitor className="w-5 h-5 text-white" />
                </button>
                <button 
                  onClick={endVideoCall}
                  className="px-6 py-3 bg-rose-600 hover:bg-rose-500 rounded-full font-bold text-xs shadow-lg transition-all cursor-pointer"
                >
                  End Session
                </button>
              </div>

            </div>

            {/* Right: Side Consultation Room Panel (Prescriptions & Notes) */}
            <div className="w-full md:w-80 bg-slate-900 border-l border-slate-800 flex flex-col">
              
              {/* Prescriptions checkoff review */}
              <div className="p-4 border-b border-slate-800 flex-1 overflow-y-auto space-y-4">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Active Regimen Items</span>
                {activeConsultation?.treatmentPlan ? (
                  <div className="space-y-2">
                    {activeConsultation.treatmentPlan.routines.map((r) => (
                      <div key={r.id} className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-xs space-y-1">
                        <div className="flex gap-1.5 items-center font-bold">
                          <span className="text-[8px] bg-sky-500/10 text-sky-400 px-1 rounded uppercase">{r.timeOfDay}</span>
                          <span className="text-white">{r.productName}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-normal leading-normal">{r.instructions}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-slate-500 block">Doctor has not finalized routines yet.</span>
                )}
              </div>

              {/* Chat room messages during video call */}
              <div className="h-64 border-t border-slate-800 flex flex-col p-4">
                <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-2">Live Session Chat</span>
                <div className="flex-1 overflow-y-auto space-y-2 text-xs pr-1">
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                    <span className="font-bold text-sky-400 block text-[10px]">Dr. Jenkins</span>
                    <p className="font-normal mt-0.5">Let's check those cheeks markers. Make sure you avoid sun beds.</p>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-855 text-right">
                    <span className="font-bold text-emerald-400 block text-[10px]">Sarah Miller (You)</span>
                    <p className="font-normal mt-0.5">Understood, doctor.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Skincare Reminder Banner */}
      <div className="bg-gradient-to-r from-emerald-500/15 via-brand-teal/10 to-transparent border border-emerald-500/20 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-300">
        <div className="flex gap-3 items-start sm:items-center">
          <div className="p-2 rounded-xl bg-brand-emerald/10 text-brand-emerald shrink-0">
            <BellRing className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Clinical Skin Checklist Reminder</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">Log your morning routine and check skin diary changes for week 4 progress.</p>
          </div>
        </div>
        <button 
          onClick={() => setActiveTab("routine")}
          className="text-xs font-bold px-4 py-2 rounded-lg bg-brand-emerald text-white hover:opacity-95 shadow-sm self-start sm:self-auto cursor-pointer shrink-0"
        >
          Track Regimen
        </button>
      </div>

      {/* Grid: Navigation & Workspace */}
      {/* Scrollable tab nav for mobile — appears above main grid */}
      <div className="tab-nav-scroll bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-card-border">
        {([
          { key: "passport", label: "Skin Passport" },
          { key: "profile", label: "Skin Profile" },
          { key: "consult", label: "Consultation" },
          { key: "routine", label: "Regimen" },
          { key: "coach", label: "AI Coach" },
          { key: "billing", label: "Billing" }
        ] as { key: typeof activeTab; label: string }[]).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`shrink-0 text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-white dark:bg-dark-card shadow text-foreground"
                : "text-slate-500 hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        
        {/* Left Column: Skin Passport Identity */}
        <div className="lg:col-span-1 space-y-4 sm:space-y-6">
          
          {/* Identity Passport */}
          <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-card-border">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Patient Identity Profile</span>
              <span className="text-[9px] bg-emerald-500/10 text-brand-emerald font-bold font-mono px-2 py-0.5 rounded-full">OS Sync</span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 leading-relaxed">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl">
                  <span className="text-[9px] text-slate-400 block">Skin Type</span>
                  <span className="font-bold text-foreground capitalize mt-0.5 block">{currentProfile.skinProfile.skinType}</span>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl">
                  <span className="text-[9px] text-slate-400 block">Sensitivity</span>
                  <span className="font-bold text-foreground mt-0.5 block">Medium</span>
                </div>
              </div>

              <div className="space-y-1 leading-relaxed">
                <span className="text-[9px] text-slate-400 block">Known Allergies</span>
                <p className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl text-slate-600 dark:text-slate-350 font-normal">
                  {currentProfile.skinProfile.allergies}
                </p>
              </div>

              <div className="space-y-1 leading-relaxed">
                <span className="text-[9px] text-slate-400 block">Previous Treatments</span>
                <p className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl text-slate-600 dark:text-slate-350 font-normal">
                  {currentProfile.skinProfile.previousTreatments}
                </p>
              </div>
            </div>
          </div>

          {/* AI Intake Pre-screener indicators */}
          {activeConsultation && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-1.5 pb-3 border-b border-card-border">
                <Sparkles className="w-4 h-4 text-brand-emerald animate-pulse" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">AI Intake Pre-Screener</span>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Visible Anomalies</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {activeConsultation.aiSummary.visibleConcerns.map((tag, idx) => (
                      <span key={idx} className="bg-slate-100 dark:bg-slate-800 text-[10px] px-2 py-0.5 rounded font-semibold text-slate-700 dark:text-slate-350">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-card-border/50">
                  <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">Skin Index Telemetry</span>
                  {[
                    { label: "Dryness index", val: activeConsultation.aiSummary.metrics.dryness, color: "bg-amber-400" },
                    { label: "Vascular redness", val: activeConsultation.aiSummary.metrics.redness, color: "bg-red-400" },
                    { label: "Surface roughness", val: activeConsultation.aiSummary.metrics.texture, color: "bg-emerald-400" }
                  ].map((m, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
                        <span>{m.label}</span>
                        <span>{m.val}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${m.color}`} style={{ width: `${m.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Columns: Workspace Viewports */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          
          {/* Tab Viewport Workspace */}
          {activeTab === "passport" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {activeConsultation ? (
                <>
                  {/* Before after compare */}
                  <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6">
                    <div className="flex justify-between items-center pb-3 border-b border-card-border">
                      <div>
                        <h3 className="text-sm font-bold text-foreground">AI Before & After Progress Report</h3>
                        <p className="text-[10px] text-slate-400 mt-0.5">Visual difference mapping and surface recovery index</p>
                      </div>
                      <button
                        onClick={() => setShowProgressModal(true)}
                        className="flex items-center gap-1 py-1 px-3 border border-card-border rounded-xl text-[11px] font-bold hover:bg-slate-500/5 transition-all cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>Log Skin Photo</span>
                      </button>
                    </div>

                    {beforeAfterReport ? (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Baseline Intake</span>
                            <div className="aspect-video relative rounded-xl overflow-hidden border border-card-border bg-slate-900">
                              <img src={beforeAfterReport.baselineUrl} className="w-full h-full object-cover" />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider font-mono text-brand-emerald">Week 4 Progress</span>
                            <div className="aspect-video relative rounded-xl overflow-hidden border border-emerald-500/20 bg-slate-900">
                              <img src={beforeAfterReport.progressUrl} className="w-full h-full object-cover" />
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-900 border border-card-border p-4 rounded-xl flex gap-3 items-start text-xs">
                          <Sparkles className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5 animate-pulse" />
                          <div>
                            <div className="flex justify-between items-center font-bold">
                              <span className="text-foreground">AI Skin healing telemetry</span>
                              <span className="text-brand-emerald text-sm font-mono">{beforeAfterReport.score}% recovery rate</span>
                            </div>
                            <p className="text-slate-500 font-normal leading-relaxed mt-1">{beforeAfterReport.assessment}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border border-dashed border-card-border rounded-xl p-8 text-center text-slate-405 flex flex-col items-center justify-center space-y-2">
                        <Camera className="w-8 h-8 opacity-50" />
                        <span className="text-[11px] font-bold">Comparative Visuals Pending</span>
                        <span className="text-[10px] max-w-xs leading-normal">
                          Submit a diary progress photo in the button above to enable the AI Before & After Analyzer comparison telemetry.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Smart Skin Diary timeline */}
                  <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6">
                    <h3 className="text-sm font-bold text-foreground">Smart Skin Diary Logs</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed">
                      {activeConsultation.uploadedImages.map((img) => (
                        <div key={img.id} className="border border-card-border rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900 flex flex-col">
                          <div className="aspect-video relative bg-slate-900">
                            <img src={img.url} className="w-full h-full object-cover" />
                            <span className="absolute bottom-2 left-2 bg-slate-950/80 px-2 py-0.5 rounded text-[8px] font-mono text-white">
                              {img.type.toUpperCase()}
                            </span>
                          </div>
                          <div className="p-3 space-y-1">
                            <span className="text-[9px] text-slate-400 font-mono">{new Date(img.uploadedAt).toLocaleDateString()}</span>
                            <p className="font-semibold text-foreground">{img.notes || "No log notes added."}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-white dark:bg-dark-card p-12 text-center border border-card-border rounded-2xl shadow-sm space-y-4">
                  <Layers className="w-10 h-10 text-slate-350 mx-auto animate-pulse" />
                  <h3 className="text-base font-bold">No active clinical passport found</h3>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto leading-normal">
                    Initiate a consultation room request to begin compiling your lifelong digital skin passport.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 2. Permanent Skin Profile Tab */}
          {activeTab === "profile" && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm max-w-xl mx-auto space-y-6 animate-in fade-in duration-300">
              <div>
                <h3 className="text-sm font-bold text-foreground">Manage Permanent Skin Identity</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Provide clinical indices to help doctors prevent contraindications</p>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">Skin Type Classification</label>
                    <select
                      value={skinType}
                      onChange={(e) => setSkinType(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                    >
                      <option value="combination">Combination Skin</option>
                      <option value="dry">Dry Skin</option>
                      <option value="oily">Oily Skin</option>
                      <option value="normal">Normal Skin</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">Lifestyle Stress Index</label>
                    <select
                      value={stress}
                      onChange={(e) => setStress(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                    >
                      <option value="low">Low Stress</option>
                      <option value="medium">Medium Stress</option>
                      <option value="high">High Stress</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">Diet notes (e.g. high dairy)</label>
                    <input
                      type="text"
                      value={diet}
                      onChange={(e) => setDiet(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">Average Sleep hours</label>
                    <input
                      type="number"
                      value={sleepHours}
                      onChange={(e) => setSleepHours(Number(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-600">Known Allergies / Sensitivities</label>
                  <input
                    type="text"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-600">Previous dermatology treatments</label>
                  <textarea
                    value={prevTreatments}
                    onChange={(e) => setPrevTreatments(e.target.value)}
                    rows={2}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl p-3 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer"
                >
                  Save Permanent Passport Profile
                </button>
              </form>
            </div>
          )}

          {/* 3. Consultation Center Tab */}
          {activeTab === "consult" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {activeConsultation && activeConsultation.status !== "completed" && (
                <div className="bg-gradient-to-r from-sky-500/10 via-brand-teal/5 to-transparent border border-sky-500/20 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex gap-3 items-center">
                    <div className="p-3 bg-sky-500/10 text-sky-500 rounded-xl shrink-0">
                      <Video className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">Digital Telederm consult is active</h4>
                      <p className="text-[11px] text-slate-400">Join secure room to call {doctors.find(d => d.id === activeConsultation.doctorId)?.name}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => startVideoCall("room-sarah")}
                    className="px-4 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs shadow hover:bg-sky-600 transition-all cursor-pointer"
                  >
                    Join Video Call
                  </button>
                </div>
              )}

              <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 md:p-8 max-w-2xl mx-auto shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Initiate Clinic Intake & Pre-Consultation Room</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Pre-consultation questions answered here are synced to clinic summaries.</p>
                </div>

                <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-600">Select Concern</label>
                      <select
                        value={concern}
                        onChange={(e) => setConcern(e.target.value as any)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                      >
                        <option value="Acne">Acne</option>
                        <option value="Skin irritation">Skin irritation</option>
                        <option value="Pigmentation">Pigmentation</option>
                        <option value="Hair loss">Hair loss</option>
                        <option value="Anti-aging">Anti-aging</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-600">Choose Clinician</label>
                      <select
                        value={selectedDoctorId}
                        onChange={(e) => setSelectedDoctorId(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-2.5 py-1.5 focus:outline-none"
                      >
                        <option value="">Select Doctor...</option>
                        {doctors.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name} ({d.specialty})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-900/60 border border-card-border p-4 rounded-xl space-y-3">
                    <span className="font-bold block text-slate-700 dark:text-slate-200">AI Intake prep details</span>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-500">Concern active duration</label>
                        <select
                          value={intakeDuration}
                          onChange={(e) => setIntakeDuration(Number(e.target.value))}
                          className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg px-2 py-1 focus:outline-none"
                        >
                          <option value={1}>Less than 1 month</option>
                          <option value={3}>1 to 3 months</option>
                          <option value={6}>3 to 6 months</option>
                          <option value={12}>Over 6 months</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-500">Products used (comma-separated)</label>
                        <input
                          type="text"
                          value={intakeProducts}
                          onChange={(e) => setIntakeProducts(e.target.value)}
                          placeholder="e.g. Salicylic acid, Cream"
                          className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg px-2.5 py-1 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-500">Questions for doctor (one per line)</label>
                      <textarea
                        value={intakeQuestions}
                        onChange={(e) => setIntakeQuestions(e.target.value)}
                        placeholder="Questions..."
                        rows={2}
                        className="w-full bg-white dark:bg-dark-card border border-card-border rounded-lg p-2 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600">Clinical Symptoms detail</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Details..."
                      rows={2}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl p-3 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-bold text-slate-600 block">Select Intake skin image</label>
                    <div className="grid grid-cols-2 gap-2">
                      {demoSkinUrls.map((demo) => (
                        <button
                          key={demo.name}
                          type="button"
                          onClick={() => setUploadUrl(demo.url)}
                          className={`p-2.5 rounded-xl border text-[10px] font-bold text-left transition-all ${
                            uploadUrl === demo.url 
                              ? "bg-emerald-500/10 text-brand-emerald border-brand-emerald" 
                              : "bg-slate-50 dark:bg-slate-900 border-card-border text-slate-500"
                          }`}
                        >
                          <span className="block truncate">{demo.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-brand-teal to-brand-emerald text-white font-bold rounded-xl shadow-lg shadow-teal-500/10 cursor-pointer"
                  >
                    Submit Intake & Pay Fees ($149)
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* 4. Skincare routines checklist */}
          {activeTab === "routine" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {activeConsultation?.treatmentPlan ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  
                  {/* Daily Routine checklist */}
                  <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-foreground">Regimen Daily Checklist</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Toggle checkbox once applied daily</p>
                    </div>

                    <div className="space-y-3">
                      {activeConsultation.treatmentPlan.routines.map((item) => {
                        const isCompletedToday = item.completedDays.includes(todayDateString);
                        return (
                          <div 
                            key={item.id} 
                            className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                              isCompletedToday 
                                ? "bg-emerald-500/5 border-emerald-500/20" 
                                : "bg-slate-50 dark:bg-slate-900 border-card-border hover:bg-slate-100"
                            }`}
                          >
                            <div className="space-y-0.5 text-xs">
                              <div className="flex items-center gap-2">
                                <span className={`text-[8px] font-bold uppercase px-1.5 py-0.25 rounded ${
                                  item.timeOfDay === "morning" 
                                    ? "bg-amber-100 dark:bg-amber-900/20 text-amber-600" 
                                    : "bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600"
                                }`}>
                                  {item.timeOfDay}
                                </span>
                                <span className="font-bold text-foreground">{item.productName}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 font-normal leading-normal">{item.instructions}</p>
                            </div>

                            <button
                              onClick={() => toggleRoutineItem(activeConsultation.id, item.id, todayDateString)}
                              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                                isCompletedToday ? "bg-brand-emerald border-brand-emerald text-white" : "bg-white dark:bg-dark-card border-card-border text-slate-400 hover:text-slate-600"
                              }`}
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Goal Checklist */}
                  <div className="lg:col-span-1 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6">
                    <div>
                      <h3 className="text-sm font-bold text-foreground">Regimen Goals</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Collect points to level up skin recovery goals</p>
                    </div>

                    <div className="space-y-3">
                      {activeConsultation.goals.map((g) => (
                        <div 
                          key={g.id} 
                          className={`p-3 border rounded-xl flex items-center justify-between gap-3 text-xs ${
                            g.completed ? "bg-emerald-500/5 border-emerald-500/20" : "bg-slate-50 dark:bg-slate-900 border-card-border"
                          }`}
                        >
                          <div className="flex gap-2 items-center">
                            {g.completed ? (
                              <CheckCircle className="w-4 h-4 text-brand-emerald" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-slate-300" />
                            )}
                            <span className={`font-semibold ${g.completed ? "text-slate-400 line-through" : "text-foreground"}`}>{g.title}</span>
                          </div>
                          <span className="font-mono font-bold text-brand-emerald bg-brand-emerald/10 px-2 py-0.5 rounded text-[9px]">
                            +{g.points}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="bg-white dark:bg-dark-card p-12 rounded-2xl border border-card-border text-center flex flex-col items-center justify-center space-y-3 shadow-sm">
                  <ClipboardList className="w-12 h-12 text-slate-300 animate-pulse" />
                  <h3 className="text-base font-bold">Routines details pending</h3>
                  <p className="text-xs text-slate-450 max-w-xs mx-auto leading-normal">
                    Regimen protocols will populate here once your clinician saves your treatment room.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 5. AI Skincare Coach tab */}
          {activeTab === "coach" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-in fade-in duration-300">
              
              {/* Chat room */}
              <div className="lg:col-span-2 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm flex flex-col h-[520px]">
                <div className="pb-3 border-b border-card-border flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-emerald animate-pulse" />
                    <div>
                      <h3 className="text-sm font-bold text-foreground">AI Skincare Companion</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Clinical support chat, ingredient definitions, and query preps</p>
                    </div>
                  </div>
                  <span className="text-[9px] bg-rose-500/10 text-rose-500 font-semibold px-2 py-0.5 rounded">Pre-Screen</span>
                </div>

                <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 text-xs">
                  {activeConsultation?.messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex gap-3 max-w-[85%] ${
                        msg.sender === "patient" ? "ml-auto flex-row-reverse" : "mr-auto"
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold font-mono ${
                        msg.sender === "patient" ? "bg-emerald-500/20 text-emerald-600" : "bg-teal-500/20 text-teal-600"
                      }`}>
                        {msg.sender === "patient" ? "SM" : "AI"}
                      </div>
                      
                      <div className={`p-3 rounded-xl border leading-relaxed ${
                        msg.sender === "patient"
                          ? "bg-brand-emerald text-white border-brand-emerald"
                          : "bg-teal-500/5 text-slate-800 dark:text-slate-200 border-teal-500/10"
                      }`}>
                        <p className="font-normal">{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendChat} className="border-t border-card-border pt-3 flex gap-2 shrink-0">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about Niacinamide, Retinol compatibility, daily routine orders..."
                    className="flex-1 bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-teal"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-xl bg-brand-teal text-white hover:opacity-95 shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Product Checker */}
              <div className="lg:col-span-1 bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-foreground">AI Product Compatibility Checker</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Check chemical interactions before daily routine mixing</p>
                </div>

                <form onSubmit={checkProductCompatibility} className="space-y-4 text-xs font-sans">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-650">Ingredient 1</label>
                    <input
                      type="text"
                      value={ing1}
                      onChange={(e) => setIng1(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none font-semibold text-slate-800 dark:text-slate-200"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-655">Ingredient 2</label>
                    <input
                      type="text"
                      value={ing2}
                      onChange={(e) => setIng2(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-lg px-2.5 py-1.5 focus:outline-none font-semibold text-slate-800 dark:text-slate-200"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-lg hover:opacity-90 cursor-pointer"
                  >
                    Check Chemical Synergy
                  </button>
                </form>

                {compatReport && (
                  <div className={`p-4 rounded-xl border leading-relaxed text-xs space-y-1 animate-in fade-in duration-200 ${
                    compatReport.status === "danger"
                      ? "bg-rose-500/5 border-rose-500/20 text-rose-800 dark:text-rose-400"
                      : compatReport.status === "warning"
                      ? "bg-amber-500/5 border-amber-500/20 text-amber-800 dark:text-amber-400"
                      : "bg-emerald-500/5 border-emerald-500/20 text-emerald-800 dark:text-emerald-400"
                  }`}>
                    <div className="flex gap-1.5 items-center font-bold">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="capitalize">{compatReport.status} Report</span>
                    </div>
                    <p className="font-normal mt-0.5">{compatReport.text}</p>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* 6. Billing ledgers tab */}
          {activeTab === "billing" && (
            <div className="bg-white dark:bg-dark-card rounded-2xl border border-card-border p-6 shadow-sm space-y-6 animate-in fade-in duration-300 text-xs">
              <div className="pb-3 border-b border-card-border flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Clinic Invoice ledger</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Billing receipts generated for teledermatology consultations</p>
                </div>
                <span className="text-[9px] bg-sky-500/10 text-sky-500 font-bold px-2.5 py-0.5 rounded font-mono">Receipts</span>
              </div>

              <div className="space-y-4">
                {invoices.filter(i => i.profileId === activeProfileId).map((inv) => (
                  <div key={inv.id} className="p-4 border border-card-border rounded-xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex gap-2 items-center">
                        <span className="font-bold text-foreground text-sm">{inv.services}</span>
                        <span className="text-[8px] bg-emerald-500/10 text-brand-emerald font-semibold px-2 py-0.5 rounded-full">
                          {inv.status}
                        </span>
                      </div>
                      <div className="flex gap-2 text-[10px] text-slate-400">
                        <span>Clinic: {inv.clinicName}</span>
                        <span>•</span>
                        <span>Date: {inv.date}</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className="text-base font-extrabold text-foreground block">${inv.amount}</span>
                      <span className="text-[9px] text-slate-400 block font-mono">Invoice ID: {inv.id.substring(0, 8)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Progress Photo / Skin Diary Modal */}
      {showProgressModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-dark-card border border-card-border rounded-2xl w-full max-w-md shadow-2xl p-6 relative">
            <h3 className="text-base font-extrabold text-foreground border-b border-card-border pb-3">
              Add Skin Diary Entry
            </h3>

            <form onSubmit={handleProgressSubmit} className="space-y-4 mt-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-200">Current Phase Name</label>
                <input
                  type="text"
                  value={progressPhase}
                  onChange={(e) => setProgressPhase(e.target.value)}
                  placeholder="E.g. Week 4 Check-in, Month 2 Progress"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-200">Diary Entry Notes</label>
                <input
                  type="text"
                  value={diaryNotes}
                  onChange={(e) => setDiaryNotes(e.target.value)}
                  placeholder="Describe any skin flare, itchiness, dryness changes..."
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-card-border rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-200">Select skin image URL</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {demoSkinUrls.map((demo) => (
                    <button
                      key={demo.name}
                      type="button"
                      onClick={() => setProgressPhotoUrl(demo.url)}
                      className={`text-[10px] p-2 rounded-xl border text-left transition-all ${
                        progressPhotoUrl === demo.url 
                          ? "bg-emerald-500/10 text-brand-emerald border-brand-emerald font-semibold" 
                          : "bg-slate-50 border-card-border text-slate-500"
                      }`}
                    >
                      <span className="block truncate font-medium">{demo.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-card-border">
                <button
                  type="button"
                  onClick={() => setShowProgressModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-teal to-brand-emerald text-white font-bold"
                >
                  Log Photo Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
