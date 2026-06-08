"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Circle, Download, Share2, RotateCcw } from "lucide-react";
import { useLang } from "@/context/language-context";

interface ChecklistItem {
  id: string;
  category: string;
  text: string;
  textHi: string;
  priority: "critical" | "important" | "optional";
}

const categories = [
  { id: "planning", label: "Planning & Vision", labelHi: "योजना और दृष्टि", color: "bg-blue-500", items: 5 },
  { id: "legal", label: "Legal Setup", labelHi: "कानूनी सेटअप", color: "bg-purple-500", items: 7 },
  { id: "land", label: "Land & Infrastructure", labelHi: "जमीन और बुनियादी ढांचा", color: "bg-amber-500", items: 6 },
  { id: "approvals", label: "Approvals & Affiliation", labelHi: "अनुमोदन और संबद्धता", color: "bg-green-500", items: 5 },
  { id: "staff", label: "Staff & Operations", labelHi: "स्टाफ और संचालन", color: "bg-rose-500", items: 4 },
  { id: "launch", label: "Launch & Marketing", labelHi: "लॉन्च और मार्केटिंग", color: "bg-cyan-500", items: 3 },
];

const checklistItems: ChecklistItem[] = [
  // Planning
  { id: "p1", category: "planning", text: "Define school's vision, mission, and core values statement", textHi: "स्कूल की दृष्टि, मिशन और मूल मूल्य विवरण परिभाषित करें", priority: "critical" },
  { id: "p2", category: "planning", text: "Conduct feasibility study — local demand, competition, demographics", textHi: "व्यावहारिकता अध्ययन करें — स्थानीय मांग, प्रतिस्पर्धा, जनसांख्यिकी", priority: "critical" },
  { id: "p3", category: "planning", text: "Choose board (CBSE / ICSE / State / IB / Cambridge) based on market research", textHi: "बाजार अनुसंधान के आधार पर बोर्ड चुनें (CBSE / ICSE / State / IB / Cambridge)", priority: "critical" },
  { id: "p4", category: "planning", text: "Create 3-year financial projection with conservative enrollment assumptions", textHi: "रूढ़िवादी नामांकन धारणाओं के साथ 3-वर्षीय वित्तीय प्रक्षेपण बनाएं", priority: "critical" },
  { id: "p5", category: "planning", text: "Identify founding team — President, Secretary, Treasurer (Society) or Trustees", textHi: "संस्थापक टीम की पहचान करें — अध्यक्ष, सचिव, कोषाध्यक्ष", priority: "critical" },
  // Legal
  { id: "l1", category: "legal", text: "Register Society / Trust / Section 8 Company with clear education objective", textHi: "स्पष्ट शिक्षा उद्देश्य के साथ सोसायटी / ट्रस्ट / सेक्शन 8 पंजीकृत करें", priority: "critical" },
  { id: "l2", category: "legal", text: "Get PAN for the entity and open dedicated bank account", textHi: "संस्था के लिए PAN प्राप्त करें और समर्पित बैंक खाता खोलें", priority: "critical" },
  { id: "l3", category: "legal", text: "Apply for 12A income tax exemption within 3 months of registration", textHi: "पंजीकरण के 3 महीने के भीतर 12A आयकर छूट के लिए आवेदन करें", priority: "critical" },
  { id: "l4", category: "legal", text: "Apply for 80G donor tax exemption (enables CSR/donations)", textHi: "80G दाता कर छूट के लिए आवेदन करें (CSR/दान सक्षम करता है)", priority: "important" },
  { id: "l5", category: "legal", text: "Get NOC from State Education Department (District level first)", textHi: "राज्य शिक्षा विभाग से NOC प्राप्त करें (पहले जिला स्तर)", priority: "critical" },
  { id: "l6", category: "legal", text: "Get building plan approved by Municipal Corporation / Panchayat", textHi: "नगर निगम / पंचायत से भवन योजना अनुमोदित करवाएं", priority: "critical" },
  { id: "l7", category: "legal", text: "Obtain Fire Safety NOC from Fire Department", textHi: "अग्नि विभाग से अग्नि सुरक्षा NOC प्राप्त करें", priority: "critical" },
  // Land
  { id: "la1", category: "land", text: "Finalize land with clear title — verify no litigation or loans", textHi: "स्पष्ट शीर्षक के साथ जमीन अंतिम करें — कोई मुकदमा या ऋण नहीं", priority: "critical" },
  { id: "la2", category: "land", text: "Confirm land area meets board minimum (CBSE: 1 acre metro, 2 acres rural)", textHi: "पुष्टि करें कि जमीन का क्षेत्र बोर्ड के न्यूनतम को पूरा करता है", priority: "critical" },
  { id: "la3", category: "land", text: "Construct building with minimum 8 classrooms (25 sq m each per RTE)", textHi: "न्यूनतम 8 कक्षाओं के साथ भवन बनाएं (RTE के अनुसार प्रत्येक 25 वर्ग मीटर)", priority: "critical" },
  { id: "la4", category: "land", text: "Install separate boy/girl toilets (minimum 1 per 40 students per gender)", textHi: "अलग लड़का/लड़की शौचालय स्थापित करें", priority: "critical" },
  { id: "la5", category: "land", text: "Set up library with minimum 200 books before affiliation inspection", textHi: "संबद्धता निरीक्षण से पहले न्यूनतम 200 पुस्तकों के साथ पुस्तकालय स्थापित करें", priority: "important" },
  { id: "la6", category: "land", text: "Install CCTV cameras in corridors, entry, and key areas (state mandatory)", textHi: "गलियारों, प्रवेश और प्रमुख क्षेत्रों में CCTV कैमरे स्थापित करें", priority: "important" },
  // Approvals
  { id: "a1", category: "approvals", text: "Submit board affiliation application with all required documents", textHi: "सभी आवश्यक दस्तावेजों के साथ बोर्ड संबद्धता आवेदन जमा करें", priority: "critical" },
  { id: "a2", category: "approvals", text: "Pay affiliation fee (CBSE: ₹5,000–₹1,50,000 depending on class level)", textHi: "संबद्धता शुल्क का भुगतान करें (CBSE: ₹5,000–₹1,50,000)", priority: "critical" },
  { id: "a3", category: "approvals", text: "Register school on UDISE+ portal (udiseplus.gov.in)", textHi: "UDISE+ पोर्टल पर स्कूल पंजीकृत करें (udiseplus.gov.in)", priority: "critical" },
  { id: "a4", category: "approvals", text: "Get structural stability certificate from registered architect", textHi: "पंजीकृत वास्तुकार से संरचनात्मक स्थिरता प्रमाणपत्र प्राप्त करें", priority: "important" },
  { id: "a5", category: "approvals", text: "Get water quality test certificate for potable water supply", textHi: "पीने के पानी की आपूर्ति के लिए पानी की गुणवत्ता परीक्षण प्रमाणपत्र प्राप्त करें", priority: "important" },
  // Staff
  { id: "s1", category: "staff", text: "Hire Principal 3 months before school opens (with right qualifications)", textHi: "स्कूल खुलने से 3 महीने पहले प्रिंसिपल की भर्ती करें", priority: "critical" },
  { id: "s2", category: "staff", text: "Recruit all teachers with verified qualifications and CTET certificate", textHi: "सत्यापित योग्यता और CTET प्रमाणपत्र के साथ सभी शिक्षकों की भर्ती करें", priority: "critical" },
  { id: "s3", category: "staff", text: "Register all staff with ESI and PF (within 30 days of joining)", textHi: "सभी स्टाफ को ESI और PF के साथ पंजीकृत करें (शामिल होने के 30 दिनों के भीतर)", priority: "important" },
  { id: "s4", category: "staff", text: "Issue formal appointment letters to all staff before joining date", textHi: "शामिल होने की तारीख से पहले सभी स्टाफ को औपचारिक नियुक्ति पत्र जारी करें", priority: "important" },
  // Launch
  { id: "m1", category: "launch", text: "Announce school launch: banners, social media, local newspaper ad (Feb/March)", textHi: "स्कूल लॉन्च की घोषणा करें: बैनर, सोशल मीडिया, स्थानीय अखबार विज्ञापन", priority: "critical" },
  { id: "m2", category: "launch", text: "Create Facebook Page / Instagram / WhatsApp business account for school", textHi: "स्कूल के लिए Facebook Page / Instagram / WhatsApp बिज़नेस अकाउंट बनाएं", priority: "important" },
  { id: "m3", category: "launch", text: "Organize School Open Day for parents — showcase facilities, staff, curriculum", textHi: "माता-पिता के लिए School Open Day आयोजित करें — सुविधाएं, स्टाफ, पाठ्यक्रम दिखाएं", priority: "important" },
];

export default function ChecklistPage() {
  const { lang, t } = useLang();
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const saved = localStorage.getItem("edufounder-checklist");
    if (saved) setChecked(new Set(JSON.parse(saved)));
  }, []);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem("edufounder-checklist", JSON.stringify([...next]));
      return next;
    });
  };

  const reset = () => {
    setChecked(new Set());
    localStorage.removeItem("edufounder-checklist");
  };

  const total = checklistItems.length;
  const done = checklistItems.filter((i) => checked.has(i.id)).length;
  const progress = Math.round((done / total) * 100);

  const filtered = filter === "all" ? checklistItems : checklistItems.filter((i) => i.category === filter);
  const catMap: Record<string, typeof categories[0]> = {};
  categories.forEach((c) => { catMap[c.id] = c; });

  const priorityColor: Record<string, string> = {
    critical: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
    important: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    optional: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  };

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_50%,rgba(212,160,23,0.1)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-10">
            <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
              <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
            </Link>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
              {t("School Launch Checklist", "स्कूल लॉन्च चेकलिस्ट")}
            </motion.h1>
            <p className="text-white/70 max-w-2xl mx-auto">
              {t("30 critical steps across 6 categories. Check them off as you complete. Progress saves automatically.", "6 श्रेणियों में 30 महत्वपूर्ण कदम। पूरा होने पर टिक करें।")}
            </p>
          </div>

          {/* Progress */}
          <div className="max-w-2xl mx-auto bg-white/10 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-playfair text-3xl font-bold text-gold">{progress}%</div>
                <div className="text-white/60 text-sm">{done} of {total} completed</div>
              </div>
              <div className="text-right">
                {progress === 100 && (
                  <div className="text-gold font-semibold text-lg">🎉 Ready to Launch!</div>
                )}
              </div>
            </div>
            <div className="h-3 rounded-full bg-white/10 overflow-hidden">
              <motion.div className="h-full bg-gold rounded-full" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
            </div>
            <div className="flex gap-3 mt-3">
              {categories.map((cat) => {
                const catItems = checklistItems.filter((i) => i.category === cat.id);
                const catDone = catItems.filter((i) => checked.has(i.id)).length;
                return (
                  <div key={cat.id} className="flex-1 text-center">
                    <div className="text-xs text-white/40">{cat.label.split(" ")[0]}</div>
                    <div className="text-xs font-bold text-white">{catDone}/{catItems.length}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setFilter("all")} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === "all" ? "bg-navy text-white dark:bg-gold dark:text-navy" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"}`}>
              {t("All", "सभी")} ({total})
            </button>
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setFilter(cat.id)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === cat.id ? "bg-navy text-white dark:bg-gold dark:text-navy" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"}`}>
                {lang === "hi" ? cat.labelHi : cat.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={reset} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600 text-sm hover:border-red-300 transition-all">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold text-navy font-medium text-sm"
            >
              <Download className="w-3.5 h-3.5" /> Print / PDF
            </button>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-2">
          {filter === "all" ? (
            categories.map((cat) => {
              const catItems = checklistItems.filter((i) => i.category === cat.id);
              const catDone = catItems.filter((i) => checked.has(i.id)).length;
              return (
                <div key={cat.id} className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                    <h3 className="font-playfair font-bold text-navy dark:text-white">
                      {lang === "hi" ? cat.labelHi : cat.label}
                    </h3>
                    <span className="text-xs text-muted-foreground">{catDone}/{catItems.length}</span>
                  </div>
                  {catItems.map((item) => (
                    <ChecklistRow key={item.id} item={item} checked={checked.has(item.id)} onToggle={toggle} lang={lang} priorityColor={priorityColor} />
                  ))}
                </div>
              );
            })
          ) : (
            filtered.map((item) => (
              <ChecklistRow key={item.id} item={item} checked={checked.has(item.id)} onToggle={toggle} lang={lang} priorityColor={priorityColor} />
            ))
          )}
        </div>

        {/* Download CTA */}
        <div className="mt-12 bg-navy rounded-2xl p-8 text-center">
          <h3 className="font-playfair text-2xl font-bold text-white mb-3">
            {t("Want the Complete PDF Checklist?", "पूरी PDF चेकलिस्ट चाहिए?")}
          </h3>
          <p className="text-white/60 mb-6">{t("Download printable PDF version with all 30 items.", "सभी 30 आइटम के साथ प्रिंट करने योग्य PDF संस्करण डाउनलोड करें।")}</p>
          <Link href="/downloads" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold transition-all">
            <Download className="w-4 h-4" />
            {t("Download PDF", "PDF डाउनलोड करें")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ChecklistRow({ item, checked, onToggle, lang, priorityColor }: { item: ChecklistItem; checked: boolean; onToggle: (id: string) => void; lang: string; priorityColor: Record<string, string> }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={() => onToggle(item.id)}
      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${checked ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" : "bg-white dark:bg-navy-800 border-cream-300 dark:border-navy-600 hover:border-gold/30"}`}
    >
      {checked ? (
        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
      ) : (
        <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
      )}
      <div className="flex-1">
        <p className={`text-sm ${checked ? "line-through text-muted-foreground" : "text-navy dark:text-white"}`}>
          {lang === "hi" ? item.textHi : item.text}
        </p>
      </div>
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${priorityColor[item.priority]}`}>
        {item.priority}
      </span>
    </motion.div>
  );
}
