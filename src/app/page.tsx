// src/app/page.tsx
"use client";

import React, { useState, useEffect } from "react";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================
interface EvidenceCase {
  id: string;
  type: "VIDEO" | "AUDIO" | "IMAGE" | "DOCUMENT";
  title: string;
  source: string;
  timestamp: string;
  confidenceScore: number;
  status: "FORGERY_DETECTED" | "VERIFIED_AUTHENTIC" | "UNDER_INVESTIGATION";
  summary: string;
  analystNotes: string;
}

export default function TruthLensInvestigation() {
  // ============================================================================
  // STATES
  // ============================================================================
  const [activeCase, setActiveCase] = useState<string>("CASE-2026-A8");
  const [scannerPosition, setScannerPosition] = useState<number>(0);
  const [stampTriggered, setStampTriggered] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("all");

  // Scanner Animation Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setScannerPosition((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Trigger stamp effect on case switch
  useEffect(() => {
    setStampTriggered(false);
    const timer = setTimeout(() => setStampTriggered(true), 300);
    return () => clearTimeout(timer);
  }, [activeCase]);

  // ============================================================================
  // FORENSIC DATA
  // ============================================================================
  const evidenceCases: EvidenceCase[] = [
    {
      id: "CASE-2026-A8",
      type: "VIDEO",
      title: "Deepfake Ministerial Address Broadcast",
      source: "Reuters Open-Source Intel Feed",
      timestamp: "17 JUL 2026 - 20:14 UTC",
      confidenceScore: 98.4,
      status: "FORGERY_DETECTED",
      summary: "AI-generated synthetic video manipulating facial biometrics and lip sync geometry. Generative artifact detected via spatial frequency inconsistency in the earlobe and neck micro-shadows.",
      analystNotes: "Matches known GAN pipeline patterns from localized disinfo proxy arrays. Frame rate extraction reveals artificial blending every 12th frame."
    },
    {
      id: "CASE-2026-B2",
      type: "AUDIO",
      title: "Synthesized CEO Liquid Asset Authorization",
      source: "Enterprise Financial Vault Intercept",
      timestamp: "16 JUL 2026 - 09:45 UTC",
      confidenceScore: 99.1,
      status: "FORGERY_DETECTED",
      summary: "Cloned audio payload mimicking executive voice. Fourier transform displays unnatural phase consistency and absence of natural human physiological breathing patterns.",
      analystNotes: "Voice spoofing payload deployed via high-frequency VoIP injection. Pitch contour variance is mathematically zero."
    },
    {
      id: "CASE-2026-C5",
      type: "IMAGE",
      title: "Manipulated Drone Reconnaissance Frame",
      source: "Border Security Liaison Unit",
      timestamp: "15 JUL 2026 - 14:22 UTC",
      confidenceScore: 12.5,
      status: "VERIFIED_AUTHENTIC",
      summary: "Image verification routine checking EXIF integrity, sensor noise pattern analysis (PRNU), and double-compression error level distribution. Structure is validated clean.",
      analystNotes: "Shadow vectors align exactly with metadata solar coordinates. No cloning artifacts found in pixel structures."
    },
    {
      id: "CASE-2026-D9",
      type: "DOCUMENT",
      title: "Syndicated Fake News Blueprint Dossier",
      source: "BBC Verify Collaboration Portal",
      timestamp: "14 JUL 2026 - 23:11 UTC",
      confidenceScore: 87.9,
      status: "UNDER_INVESTIGATION",
      summary: "Automated linguistic parsing shows synthetic narrative generation matching Large Language Model structural markers. Structural coordination identified across 400 proxy websites.",
      analystNotes: "Semantic density is highly repetitive. Cross-referencing entities against raw historical ground truth repositories."
    }
  ];

  const currentCaseData = evidenceCases.find(c => c.id === activeCase) || evidenceCases[0];

  const coreCapabilities = [
    { id: "media", title: "Media Verification Matrix", desc: "Surgical inspection of synthetic facial artifacts, optical flow discontinuities, and GAN fingerprints." },
    { id: "voice", title: "Voice Authentication Engine", desc: "Spectral analysis of acoustic traits, formant shifts, and synthetic voice clone identification." },
    { id: "image", title: "Image Analysis Laboratory", desc: "Pixel error level analysis (ELA), sensor noise checking, and shadow direction validation." },
    { id: "news", title: "Fake News Cross-Reference", desc: "Semantic narrative drift tracking, machine distribution maps, and structural source profiling." },
    { id: "identity", title: "Identity Protection Shield", desc: "Biometric stream locking, deepfake injection blocks during live feeds, and passport metadata defense." }
  ];

  const timelineMilestones = [
    { time: "02:00", event: "Anomalous media broadcast packet captured across maritime proxy streams." },
    { time: "02:04", event: "TruthLens neural pipelines flag voice frequency anomalies and geometric face shifts." },
    { time: "02:05", event: "Automated cryptographic metadata reports compiled and pushed directly to global news hubs." }
  ];

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#111111] font-sans antialiased relative max-w-full overflow-x-hidden selection:bg-[#8B0000] selection:text-white">
      
      {/* GLOBAL BACKGROUND PAPER TEXTURE & GRIDS */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.07] mix-blend-multiply bg-[radial-gradient(#111111_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:100px_100px]"></div>

      {/* INVESTIGATION STRING RED CORDS (SVG OVERLAY FOR FORENSIC STYLE) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-30 hidden xl:block">
        <line x1="15%" y1="20%" x2="45%" y2="55%" stroke="#8B0000" strokeWidth="1.5" strokeDasharray="3,3" />
        <line x1="85%" y1="25%" x2="55%" y2="60%" stroke="#8B0000" strokeWidth="1.5" />
        <line x1="50%" y1="85%" x2="20%" y2="120%" stroke="#002044" strokeWidth="1" strokeDasharray="5,5" />
      </svg>

      {/* NEWSROOM DOSSIER HEADER */}
      <header className="border-b-4 border-[#111111] bg-[#FCFAF5] sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">
            
            {/* Agency Branding */}
            <div className="flex items-center gap-3">
              <div className="bg-[#8B0000] p-2 text-white font-mono text-xs font-bold tracking-widest">
                TL-FORENSICS
              </div>
              <div>
                <h1 className="text-xl font-bold uppercase tracking-tight font-serif text-[#111111]">
                  TruthLens <span className="font-sans font-normal text-xs tracking-widest text-[#64748B] block md:inline md:ml-2">// VERIFICATION DOSSIER</span>
                </h1>
              </div>
            </div>

            {/* Newsroom Ticker Stats */}
            <div className="hidden lg:flex items-center gap-8 font-mono text-[11px] text-[#4A4A4A] border-l border-[#D1CFC8] pl-8">
              <div>
                <span className="text-[#8B0000] font-bold">● LIVE VERIFICATION STREAM</span>
                <p className="text-[10px] text-[#64748B]">NODES DETECTING: 4,821 / SEC</p>
              </div>
              <div>
                <span>REUTERS INTEL SYNC</span>
                <p className="text-[10px] text-[#002044] font-bold">STATUS: COMPLIANT</p>
              </div>
              <div>
                <span>INTERPOL DIG-DIV</span>
                <p className="text-[10px] text-[#002044] font-bold">SECURE CHANNEL ACTIVE</p>
              </div>
            </div>

            {/* Action Button */}
            <div>
              <button className="border-2 border-[#111111] hover:bg-[#111111] hover:text-white transition-colors px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider bg-transparent text-[#111111]">
                Scan Media Stream
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION: INVESTIGATION INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 relative z-20">
        <div className="grid grid-cols-12 gap-8 items-stretch">
          
          {/* Left Text Column */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#FCFAF5] border border-[#D1CFC8] p-8 relative shadow-sm">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#8B0000]"></div>
            
            <div className="space-y-6">
              <div className="font-mono text-[10px] text-[#64748B] uppercase tracking-[0.2em] flex items-center gap-2">
                {/* Standard Inline SVG Clock replacement */}
                <svg className="w-3 h-3 text-[#8B0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                SYSTEM LOG // REPORT REF_2026_V1
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-[#111111] leading-[1.1]">
                Truth Is <br />
                No Longer <br />
                <span className="italic underline decoration-[#8B0000] decoration-4">Obvious.</span>
              </h2>
              <p className="font-sans text-sm text-[#3A3A3A] leading-relaxed">
                We design deep forensic systems for media integrity validation. TruthLens AI continuously parsing streams to intercept forged realities, synthetic voices, and coordinated misinformation grids before they become history.
              </p>
            </div>

            <div className="border-t border-[#D1CFC8] pt-6 space-y-4">
              <div className="font-mono text-[11px] text-[#4A4A4A]">
                <strong>FORENSIC LABORATORY FOCUS:</strong>
                <ul className="mt-2 space-y-1 text-[#64748B]">
                  <li>• Generative Adversarial Network (GAN) Artifacts</li>
                  <li>• Latent Diffusion Model Noise Inconsistencies</li>
                  <li>• Cryptographic Source Provenance (C2PA)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Image/Forensic Panel Column */}
          <div className="col-span-12 lg:col-span-7 bg-black relative border-4 border-[#111111] shadow-xl group overflow-hidden min-h-[350px]">
            <img 
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80" 
              alt="Forensic analysts inside an investigative newsroom setting verifying manipulated video frames"
              className="w-full h-full object-cover filter grayscale contrast-125 opacity-70 group-hover:scale-105 transition-transform duration-700"
            />
            {/* Moving Scanner Effect Overlay */}
            <div 
              className="absolute left-0 right-0 h-1 bg-[#8B0000] opacity-80 shadow-[0_0_15px_rgba(139,0,0,0.8)] pointer-events-none transition-all"
              style={{ top: `${scannerPosition}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
            
            {/* Live Stamp overlay */}
            <div className="absolute top-6 right-6 border-4 border-[#8B0000] text-[#8B0000] uppercase font-mono font-black text-xs px-3 py-1 tracking-widest bg-white/90 rotate-12">
              REAL-TIME SCANNING
            </div>

            <div className="absolute bottom-6 left-6 right-6 font-mono text-[10px] text-white space-y-1 bg-black/80 p-4 border border-zinc-800">
              <div className="flex justify-between text-[#8B0000] font-bold">
                <span>INTEL_SOURCE: REUTERS_VERIFY_STREAM</span>
                <span>MATCH FOUND</span>
              </div>
              <p className="text-zinc-400 font-sans text-xs">Analyzing 4K stream for generative facial edge disparities and localized pixel clustering anomalies.</p>
            </div>
          </div>

        </div>
      </section>

      {/* INTERACTIVE EVIDENCE WALL SECTION */}
      <section className="py-20 border-y-2 border-[#D1CFC8] bg-[#EFECE4] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="border-b border-[#111111] pb-4 mb-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#8B0000] tracking-widest block uppercase">// CRIME SCENE EVIDENCE BOARD</span>
              <h3 className="text-3xl font-serif font-bold text-[#111111]">Active Forensic Analysis Matrix</h3>
            </div>
            <div className="flex gap-2 font-mono text-xs">
              {["all", "FORGERY_DETECTED", "VERIFIED_AUTHENTIC"].map((status) => (
                <button
                  key={status}
                  onClick={() => setActiveTab(status)}
                  className={`px-3 py-1 border border-[#111111] uppercase transition-colors ${activeTab === status ? "bg-[#111111] text-white" : "bg-[#FCFAF5] text-[#111111]"}`}
                >
                  {status.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8 items-start">
            
            {/* File Index Left Column */}
            <div className="col-span-12 lg:col-span-4 space-y-3">
              <span className="font-mono text-[10px] text-[#64748B] block uppercase tracking-wider">SUSPECT DOSSIER FILES</span>
              {evidenceCases
                .filter(c => activeTab === "all" || c.status === activeTab)
                .map((caseItem) => (
                  <div
                    key={caseItem.id}
                    onClick={() => setActiveCase(caseItem.id)}
                    className={`p-4 border border-[#D1CFC8] cursor-pointer transition-all relative ${activeCase === caseItem.id ? "bg-[#FCFAF5] shadow-md translate-x-1 border-l-4 border-l-[#8B0000]" : "bg-[#EAE6DB] hover:bg-[#FCFAF5]"}`}
                  >
                    <div className="flex justify-between items-center font-mono text-[10px]">
                      <span className="text-[#64748B]">{caseItem.id} // {caseItem.type}</span>
                      <span className={`font-bold ${caseItem.status === "FORGERY_DETECTED" ? "text-[#8B0000]" : caseItem.status === "VERIFIED_AUTHENTIC" ? "text-[#002044]" : "text-amber-700"}`}>
                        {caseItem.status.replace("_", " ")}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-sm text-[#111111] mt-2">{caseItem.title}</h4>
                  </div>
                ))}
            </div>

            {/* Central Pin Document */}
            <div className="col-span-12 lg:col-span-8 bg-[#FCFAF5] border border-[#D1CFC8] p-8 relative shadow-lg min-h-[480px] flex flex-col justify-between">
              
              {/* Evidence Thumbtack Mimic */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#8B0000] rounded-full shadow-md flex items-center justify-center border-2 border-white">
                <div className="w-1 h-1 bg-black rounded-full"></div>
              </div>

              {/* Dynamic Verification Stamp Overlay */}
              {stampTriggered && (
                <div className="absolute top-12 right-12 border-4 border-dashed border-[#8B0000] text-[#8B0000] font-mono font-black text-sm px-4 py-2 uppercase tracking-widest animate-[ping_0.5s_ease-out_1] rotate-12 bg-white/40 pointer-events-none">
                  {currentCaseData.status.replace("_", " ")}
                </div>
              )}

              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center border-b border-[#EAE6DB] pb-4 font-mono text-xs text-[#4A4A4A]">
                  <div>FILE_NO: <span className="text-[#111111] font-bold">{currentCaseData.id}</span></div>
                  <div>TIMESTAMP: <span className="text-[#111111] font-bold">{currentCaseData.timestamp}</span></div>
                  <div>SOURCE: <span className="text-[#002044] font-bold">{currentCaseData.source}</span></div>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-[#8B0000] uppercase tracking-widest block font-bold">// SYSTEM METRIC ANALYSIS</span>
                  <h3 className="text-2xl font-serif font-bold text-[#111111] tracking-tight">{currentCaseData.title}</h3>
                </div>

                <div className="grid grid-cols-12 gap-4 bg-[#F4F1EA] p-4 border border-[#D1CFC8]">
                  <div className="col-span-12 md:col-span-4 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-[#D1CFC8] py-2">
                    <span className="font-mono text-[10px] text-[#64748B] uppercase">CONFIDENCE_RATING</span>
                    <span className="text-3xl font-mono font-black text-[#111111] mt-1">{currentCaseData.confidenceScore}%</span>
                  </div>
                  <div className="col-span-12 md:col-span-8 p-2 font-sans text-xs text-[#3A3A3A] leading-relaxed">
                    <strong>INTELLIGENCE OVERVIEW:</strong> <br />
                    {currentCaseData.summary}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-[#002044] uppercase tracking-widest block font-bold"> Handwritten Field Notes //</span>
                  <p className="font-sans italic text-xs text-[#4A4A4A] bg-amber-50/60 p-4 border-l-2 border-amber-600 font-medium">
                    &quot;{currentCaseData.analystNotes}&quot;
                  </p>
                </div>
              </div>

              <div className="border-t border-[#EAE6DB] pt-4 mt-8 flex justify-between items-center text-xs font-mono">
                <span className="text-[#64748B]">TRUTHLENS COMPLIANT INTERFACE V1.5</span>
                <div className="flex gap-4">
                  {/* Inline pure SVG icons instead of lucide-react */}
                  <button className="text-[#8B0000] hover:underline flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                    </svg> 
                    Isolate Artifacts
                  </button>
                  <button className="text-[#111111] hover:underline flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Export Dossier
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CORE CAPABILITIES MATRIX */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="border-b-2 border-[#111111] pb-4 mb-12">
          <span className="font-mono text-xs text-[#8B0000] tracking-widest block uppercase">// CRIME RESEARCH DEPARTMENTS</span>
          <h3 className="text-3xl font-serif font-black text-[#111111]">Deep Verification Capabilities</h3>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {coreCapabilities.map((cap, idx) => (
            <div 
              key={cap.id} 
              className={`border border-[#D1CFC8] p-6 bg-[#FCFAF5] shadow-sm relative col-span-12 md:col-span-6 ${idx === 4 ? "lg:col-span-12" : "lg:col-span-6"}`}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-[#002044]"></div>
              <div className="flex justify-between items-start font-mono text-[11px] text-[#64748B]">
                <span>LAB_SECTION // 0{idx + 1}</span>
                <span className="text-[#8B0000]">ACTIVE_SCAN</span>
              </div>
              <h4 className="text-lg font-serif font-bold text-[#111111] mt-4 mb-2 uppercase tracking-tight">{cap.title}</h4>
              <p className="font-sans text-xs text-[#4A4A4A] leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORENSIC EVIDENCE TIMELINE SECTION */}
      <section className="py-24 border-t border-[#D1CFC8] bg-[#FCFAF5] relative z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-2 mb-16">
            <span className="font-mono text-xs text-[#8B0000] tracking-widest block uppercase">// TEMPORAL RECONSTRUCTION</span>
            <h3 className="text-3xl font-serif font-bold text-[#111111]">Automated Mitigation Cascade Timeline</h3>
          </div>

          <div className="relative border-l-2 border-[#111111] pl-6 space-y-12 ml-4">
            {timelineMilestones.map((m, index) => (
              <div key={index} className="relative">
                {/* Timeline node indicator */}
                <div className="absolute -left-[31px] top-0.5 w-4 h-4 bg-[#8B0000] border-2 border-[#FCFAF5] shadow-sm"></div>
                <div className="font-mono text-xs text-[#002044] font-bold">DELTA T: {m.time} SECONDS</div>
                <p className="font-sans text-sm text-[#111111] mt-1 font-medium leading-relaxed">{m.event}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ENTERPRISE & GOVERNMENT SOLUTIONS PANEL */}
      <section className="py-24 border-t-2 border-[#111111] bg-[#111111] text-[#FCFAF5] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-12 gap-12 items-center">
            
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <span className="font-mono text-xs text-[#8B0000] tracking-widest block uppercase">// INTERNATIONAL LAW COMPLIANCE</span>
              <h3 className="text-3xl font-serif font-bold text-white tracking-tight">Institutional &amp; Global Enterprise Operations</h3>
              <p className="font-sans font-light text-xs text-zinc-400 leading-relaxed">
                TruthLens deployments align explicitly with international news agency protocols, legal verification frameworks, and cyber defense mandates. We maintain sovereign cloud isolation tiers for government apparatus intelligence.
              </p>
            </div>

            <div className="col-span-12 lg:col-span-7 grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-6 bg-zinc-900 p-6 border border-zinc-800 space-y-4">
                <span className="font-mono text-[10px] text-[#8B0000] block tracking-wider">SECURE SUITE ALPHA</span>
                <h4 className="font-serif font-bold text-sm text-white uppercase">Government Sovereign Grid</h4>
                <p className="font-sans text-xs text-zinc-400">Isolated infrastructure APIs optimized for national security, border biometric validation, and strategic psychological campaign blocking.</p>
              </div>

              <div className="col-span-12 md:col-span-6 bg-zinc-900 p-6 border border-zinc-800 space-y-4">
                <span className="font-mono text-[10px] text-[#00E5FF] block tracking-wider">SECURE SUITE BETA</span>
                <h4 className="font-serif font-bold text-sm text-white uppercase">Global Newsroom Integration</h4>
                <p className="font-sans text-xs text-zinc-400">Sub-second stream checking infrastructure built directly into live satellite media routing stacks for broadcast compliance.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DOSSIER SUBMISSION / CONTACT FORM */}
      <section className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-8">
        <div className="space-y-2">
          <span className="font-mono text-xs text-[#8B0000] tracking-widest block uppercase">// SECURE REPORT CHANNEL</span>
          <h3 className="text-3xl font-serif font-bold text-[#111111]">Initiate Infrastructure Integration</h3>
          <p className="font-sans text-xs text-[#64748B] max-w-md mx-auto">
            Authorize encrypted communication routing pipelines with our forensic security division.
          </p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-left bg-[#FCFAF5] p-8 border border-[#D1CFC8] shadow-sm">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-[#4A4A4A] uppercase">AGENCY_ROUTING_EMAIL</label>
              <input 
                type="email" 
                required
                className="bg-[#F4F1EA] border border-[#D1CFC8] px-3 py-2 font-mono text-xs text-[#111111] focus:outline-none focus:border-[#8B0000]"
                placeholder="analyst@agency.org"
              />
            </div>
            <div className="col-span-12 md:col-span-6 flex flex-col gap-1.5">
              <label className="font-mono text-[10px] text-[#4A4A4A] uppercase">CLEARANCE_LEVEL</label>
              <select className="bg-[#F4F1EA] border border-[#D1CFC8] px-3 py-2 font-mono text-xs text-[#111111] focus:outline-none focus:border-[#8B0000]">
                <option>Tier-1 Media Publisher</option>
                <option>State Intelligence Office</option>
                <option>Enterprise Compliance Officer</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[10px] text-[#4A4A4A] uppercase">INTEGRATION_SCOPE_DESCRIPTION</label>
            <textarea 
              rows={4}
              className="bg-[#F4F1EA] border border-[#D1CFC8] px-3 py-2 font-mono text-xs text-[#111111] focus:outline-none focus:border-[#8B0000]"
              placeholder="Specify requirements regarding data throughput speeds and stream integration nodes..."
            />
          </div>
          <button type="submit" className="w-full bg-[#111111] text-white font-mono text-xs font-bold uppercase tracking-widest py-3 border border-[#111111] hover:bg-transparent hover:text-[#111111] transition-colors">
            Transmit Secure Signal &rarr;
          </button>
        </form>
      </section>

      {/* ARCHIVAL JOURNAL FOOTER */}
      <footer className="bg-[#FCFAF5] border-t-4 border-[#111111] text-[#64748B] font-mono text-[10px] py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[#111111] font-bold tracking-widest block font-serif">TRUTHLENS AI FORENSICS DIVISION</span>
            <p className="text-[9px]">Cryptographic media verification systems ledger. All rights reserved © 2026.</p>
          </div>
          <div className="flex gap-6 text-[#4A4A4A]">
            <a href="#" className="hover:underline hover:text-[#8B0000]">PROVENANCE_LEDGER</a>
            <a href="#" className="hover:underline hover:text-[#8B0000]">C2PA_COMPLIANCE</a>
            <a href="#" className="hover:underline hover:text-[#8B0000]">ENCRYPTED_ARCHIVE</a>
          </div>
        </div>
      </footer>

    </div>
  );
}