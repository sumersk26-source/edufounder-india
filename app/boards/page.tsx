"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle, HelpCircle, ChevronDown } from "lucide-react";
import { useLang } from "@/context/language-context";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const boards = [
  {
    id: "cbse",
    name: "CBSE",
    full: "Central Board of Secondary Education",
    color: "blue",
    tagline: "India's most popular board — National reach, Hindi-friendly",
    schools: "26,000+",
    affiliationFee: "₹5K–₹1.5L (by class)",
    portal: "cbseaff.nic.in",
    affiliation: "2–4 years",
    cost: "₹1.5–5 Cr total investment",
    targetMarket: "Middle & upper-middle income families, Tier 1/2/3 cities",
    curriculum: "NCERT textbooks, CCE assessment, competency-based education under NEP 2020",
    infrastructure: "1 acre (metro), 1.5 acres (sub-urban), 2 acres (rural). 8+ classrooms, labs for Class 9+",
    process: [
      "Register entity (Society/Trust/Section 8)",
      "Get state NOC from education department",
      "Construct building as per CBSE norms",
      "Apply on cbseaff.nic.in for provisional affiliation",
      "CBSE inspection by regional office team",
      "Get affiliation number — start classes",
      "Upgrade affiliation for each level (Primary → Upper Primary → Secondary → Sr. Secondary)",
    ],
    pros: [
      "Nationally recognized — students can move anywhere in India",
      "Largest pool of trained CBSE teachers available",
      "NCERT books keep curriculum cost low",
      "Strong brand recognition among Indian parents",
      "NEP 2020 compliance built into CBSE norms",
      "Fastest-growing board in India",
    ],
    cons: [
      "Competitive landscape — many CBSE schools in every city",
      "Strict infrastructure norms — high land requirement",
      "Board affiliation upgrades needed for each level",
      "Board exam results published publicly — pressure on school",
    ],
    salary: { prt: "₹12,000–22,000", tgt: "₹18,000–35,000", pgt: "₹25,000–45,000", principal: "₹40,000–80,000" },
  },
  {
    id: "icse",
    name: "ICSE",
    full: "Indian Certificate of Secondary Education (CISCE)",
    color: "purple",
    tagline: "Premium English education — ideal for high-income urban families",
    schools: "2,900+",
    affiliationFee: "₹25,000–₹3L (by class)",
    portal: "cisce.org",
    affiliation: "3–5 years",
    cost: "₹3–10 Cr total investment",
    targetMarket: "Upper-income urban families, metro cities, expat communities",
    curriculum: "Broader syllabus, more languages, arts focus, detailed English literature",
    infrastructure: "Min 2 acres in most cases, strict lab norms, library with 3,000+ books",
    process: [
      "Form Society/Trust with education objective",
      "Purchase/lease minimum 2 acres land",
      "Get NOC from state education department",
      "Apply to CISCE (Council for ICSE Examinations) New Delhi",
      "CISCE sends inspection committee",
      "Provisional affiliation for 5 years",
      "Apply for full affiliation after 5 years of operation",
    ],
    pros: [
      "Premium positioning — higher fee collection",
      "Strong English skills — better college preparation",
      "Detailed curriculum — better critical thinking",
      "Preferred by NRI and corporate families",
      "Less competition (fewer ICSE schools)",
    ],
    cons: [
      "Teacher pool is smaller — hard to find ICSE-experienced teachers",
      "Strict and expensive infrastructure requirements",
      "Longer affiliation process — more documentation",
      "Students find it tough — parent complaints if results poor",
      "Limited in rural and Tier 3 cities",
    ],
    salary: { prt: "₹15,000–28,000", tgt: "₹22,000–42,000", pgt: "₹30,000–55,000", principal: "₹50,000–1,00,000" },
  },
  {
    id: "state",
    name: "State Board",
    full: "State Board of Secondary Education",
    color: "green",
    tagline: "Easiest entry — maximum reach in local markets",
    schools: "1,50,000+",
    affiliationFee: "₹2,000–₹50,000",
    portal: "State-specific (e.g., msbshse.ac.in, upmsp.edu.in)",
    affiliation: "1–2 years",
    cost: "₹50L–2 Cr total investment",
    targetMarket: "Lower-middle to middle-income families, rural, semi-urban, Tier 3 cities",
    curriculum: "State-specific syllabus, regional language option, aligned with local culture",
    infrastructure: "Most flexible — varies by state. Maharashtra: 3,000+ sq ft acceptable for primary",
    process: [
      "Register Society/Trust at district level",
      "Get Permission from District Education Office",
      "Submit building and staff details",
      "District level inspection",
      "State Board provisional recognition",
      "Annual renewal of recognition initially",
    ],
    pros: [
      "Easiest and fastest affiliation — 1–2 years",
      "Lowest investment threshold",
      "Strong local demand — most Indian students in state board",
      "Flexibility in medium of instruction",
      "Government scheme eligibility easier",
    ],
    cons: [
      "Lower prestige perception vs CBSE/ICSE",
      "Students may migrate to CBSE for Class 9+",
      "Limited to state — students can't easily move nationally",
      "Textbook quality varies by state",
    ],
    salary: { prt: "₹10,000–18,000", tgt: "₹14,000–28,000", pgt: "₹20,000–38,000", principal: "₹30,000–60,000" },
  },
  {
    id: "ib",
    name: "IB",
    full: "International Baccalaureate",
    color: "amber",
    tagline: "Global curriculum for premium schools — high investment, high return",
    schools: "190+ in India",
    affiliationFee: "USD 5,000–15,000+ (₹4–12L)",
    portal: "ibo.org",
    affiliation: "3–5 years",
    cost: "₹5–20 Cr total investment",
    targetMarket: "Premium urban, expat families, HNI (High Net Worth Individuals), international recognition",
    curriculum: "PYP (Primary), MYP (Middle), DP (Diploma), CP (Career). Inquiry-based, globally recognized",
    infrastructure: "World-class labs, library, sports, specialized rooms. Premium construction required",
    process: [
      "Apply to IBO (Geneva) for Candidacy status",
      "Hire IB-trained coordinator and teachers",
      "Implement IB curriculum under candidacy",
      "IBO site visit after 2–3 years",
      "Authorization as IB World School",
      "Annual fees to IBO in USD",
    ],
    pros: [
      "Globally recognized — best for internationally mobile families",
      "Highest fee potential (₹2–15L annual tuition)",
      "Premium brand — attracts top faculty",
      "Strong inquiry-based pedagogy",
      "College counseling support built in",
    ],
    cons: [
      "Very high initial investment (₹5Cr+)",
      "Annual fees to IBO are expensive (USD 10,000+)",
      "Very small teacher pool — must hire internationally sometimes",
      "Not recognized by state for Class 10 board exams — need dual certification",
      "Not suitable for budget-conscious markets",
    ],
    salary: { prt: "₹25,000–50,000", tgt: "₹35,000–65,000", pgt: "₹45,000–90,000", principal: "₹80,000–2,00,000" },
  },
  {
    id: "cambridge",
    name: "Cambridge IGCSE",
    full: "Cambridge Assessment International Education (CAIE)",
    color: "rose",
    tagline: "International curriculum with subject flexibility — growing in India",
    schools: "400+ in India",
    affiliationFee: "USD 2,500–8,000 (₹2–6.5L)",
    portal: "cambridgeinternational.org",
    affiliation: "2–4 years",
    cost: "₹3–10 Cr total investment",
    targetMarket: "Upper-income urban, NRI returnees, families planning higher education abroad",
    curriculum: "Primary, Lower Secondary, IGCSE (Class 9–10), A-Level (Class 11–12). 70+ subjects",
    infrastructure: "Good labs, library, sports facilities. Slightly less strict than IB",
    process: [
      "Apply to CAIE for Centre registration",
      "CAIE evaluates infrastructure and capacity",
      "Provisional Centre status granted",
      "First batch registered with CAIE for exams",
      "Exams conducted under CAIE supervision",
      "Annual renewal and fees",
    ],
    pros: [
      "Globally recognized — especially UK, US, Australia",
      "More flexible than IB — can mix with CBSE/ICSE",
      "Wide subject choice — 70+ IGCSE subjects",
      "Growing recognition in India for domestic colleges",
      "Strong alumni network globally",
    ],
    cons: [
      "Not yet fully recognized by all Indian universities for domestic admissions",
      "High exam fees per student (USD 100+ per subject)",
      "Need CAIE-trained staff — limited in India",
      "Currency risk — fees in USD",
    ],
    salary: { prt: "₹22,000–45,000", tgt: "₹32,000–60,000", pgt: "₹42,000–80,000", principal: "₹75,000–1,80,000" },
  },
];

const comparisonFields = [
  { key: "schools", label: "Schools in India" },
  { key: "affiliationFee", label: "Affiliation Fee" },
  { key: "affiliation", label: "Time to Affiliate" },
  { key: "cost", label: "Total Investment" },
  { key: "targetMarket", label: "Target Market" },
];

const quizQuestions = [
  {
    q: "What is your total available investment?",
    options: [
      { label: "Under ₹1 Cr", boards: ["state"] },
      { label: "₹1–3 Cr", boards: ["cbse", "state"] },
      { label: "₹3–8 Cr", boards: ["cbse", "icse", "cambridge"] },
      { label: "₹8 Cr+", boards: ["ib", "cambridge", "icse"] },
    ],
  },
  {
    q: "What type of city / location?",
    options: [
      { label: "Rural / Tier 3", boards: ["state", "cbse"] },
      { label: "Tier 2 city", boards: ["cbse", "state"] },
      { label: "Tier 1 / Metro", boards: ["cbse", "icse", "cambridge"] },
      { label: "Metro + expat community", boards: ["ib", "cambridge", "icse"] },
    ],
  },
  {
    q: "Who is your primary target parent?",
    options: [
      { label: "Working class / farmers", boards: ["state"] },
      { label: "Government employees / teachers", boards: ["cbse", "state"] },
      { label: "Business owners / professionals", boards: ["cbse", "icse"] },
      { label: "Corporates / HNI / expats", boards: ["ib", "cambridge"] },
    ],
  },
  {
    q: "How important is global recognition?",
    options: [
      { label: "Not important — India focus", boards: ["cbse", "state"] },
      { label: "Somewhat important", boards: ["cbse", "icse"] },
      { label: "Very important — international universities", boards: ["cambridge", "ib"] },
    ],
  },
  {
    q: "How soon do you need affiliation?",
    options: [
      { label: "ASAP — within 2 years", boards: ["state", "cbse"] },
      { label: "3–4 years is fine", boards: ["cbse", "icse", "cambridge"] },
      { label: "5+ years — we're planning big", boards: ["ib", "cambridge"] },
    ],
  },
];

export default function BoardsPage() {
  const { lang, t } = useLang();
  const [activeBoard, setActiveBoard] = useState("cbse");
  const [compareA, setCompareA] = useState("cbse");
  const [compareB, setCompareB] = useState("icse");
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string[]>>({});
  const [quizResult, setQuizResult] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>("process");

  const currentBoard = boards.find((b) => b.id === activeBoard)!;
  const boardA = boards.find((b) => b.id === compareA)!;
  const boardB = boards.find((b) => b.id === compareB)!;

  const handleQuizAnswer = (qi: number, boardIds: string[]) => {
    const next = { ...quizAnswers, [qi]: boardIds };
    setQuizAnswers(next);

    if (Object.keys(next).length === quizQuestions.length) {
      const scores: Record<string, number> = {};
      Object.values(next).forEach((ids) => {
        ids.forEach((id) => {
          scores[id] = (scores[id] || 0) + 1;
        });
      });
      const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      setQuizResult(best);
    }
  };

  const colorMap: Record<string, string> = {
    blue: "bg-blue-500", purple: "bg-purple-500", green: "bg-green-500",
    amber: "bg-amber-500", rose: "bg-rose-500",
  };

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      {/* Header */}
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(212,160,23,0.12)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("School Board Comparison Guide", "स्कूल बोर्ड तुलना गाइड")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            {t("CBSE vs ICSE vs State Board vs IB vs Cambridge — complete comparison with affiliation process, costs, pros & cons", "CBSE vs ICSE vs State Board vs IB vs Cambridge — पूरी तुलना")}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Board Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {boards.map((b) => (
            <button
              key={b.id}
              onClick={() => setActiveBoard(b.id)}
              className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                activeBoard === b.id
                  ? "bg-navy text-white dark:bg-gold dark:text-navy shadow-lg"
                  : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600 hover:border-gold/50"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Active Board Detail */}
        <motion.div
          key={activeBoard}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 overflow-hidden mb-12"
        >
          <div className={`${colorMap[currentBoard.color]} p-6 text-white`}>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-playfair text-3xl font-bold mb-1">{currentBoard.name}</h2>
                <p className="text-white/80 text-sm">{currentBoard.full}</p>
                <p className="text-white/90 mt-2 italic">&ldquo;{currentBoard.tagline}&rdquo;</p>
              </div>
              <div className="text-right">
                <div className="text-white/70 text-xs">Schools in India</div>
                <div className="font-playfair text-3xl font-bold">{currentBoard.schools}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              {[
                { label: "Affiliation Fee", value: currentBoard.affiliationFee },
                { label: "Time to Affiliate", value: currentBoard.affiliation },
                { label: "Total Investment", value: currentBoard.cost },
                { label: "Portal", value: currentBoard.portal },
              ].map((item, i) => (
                <div key={i} className="bg-white/10 rounded-xl p-3">
                  <div className="text-white/60 text-xs">{item.label}</div>
                  <div className="text-white font-semibold text-sm mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-2">Target Market</h4>
                <p className="text-sm text-muted-foreground">{currentBoard.targetMarket}</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-2">Curriculum Style</h4>
                <p className="text-sm text-muted-foreground">{currentBoard.curriculum}</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-2">Infrastructure Norms</h4>
                <p className="text-sm text-muted-foreground">{currentBoard.infrastructure}</p>
              </div>
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-2">Staff Salary Range</h4>
                <div className="space-y-1">
                  {[
                    { role: "Principal", sal: currentBoard.salary.principal },
                    { role: "PGT (Cl 11–12)", sal: currentBoard.salary.pgt },
                    { role: "TGT (Cl 6–10)", sal: currentBoard.salary.tgt },
                    { role: "PRT (Cl 1–5)", sal: currentBoard.salary.prt },
                  ].map((s, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{s.role}</span>
                      <span className="font-mono text-navy dark:text-white font-medium">{s.sal}/mo</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sections */}
            {[
              { key: "process", label: t("Affiliation Process", "संबद्धता प्रक्रिया"), items: currentBoard.process, color: "blue" },
              { key: "pros", label: t("Pros / Advantages", "फायदे"), items: currentBoard.pros, color: "green" },
              { key: "cons", label: t("Cons / Challenges", "नुकसान"), items: currentBoard.cons, color: "red" },
            ].map((section) => (
              <div key={section.key} className="border border-cream-300 dark:border-navy-600 rounded-xl overflow-hidden mb-3">
                <button
                  onClick={() => setExpandedSection(expandedSection === section.key ? null : section.key)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-cream dark:hover:bg-navy-700 transition-colors"
                >
                  <h4 className="font-semibold text-navy dark:text-white">{section.label}</h4>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedSection === section.key ? "rotate-180" : ""}`} />
                </button>
                {expandedSection === section.key && (
                  <div className="px-4 pb-4">
                    <ul className="space-y-2">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          {section.key === "pros" ? (
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          ) : section.key === "cons" ? (
                            <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                          ) : (
                            <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">{i + 1}</span>
                          )}
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Side-by-side comparison */}
        <div className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-6 mb-12">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6">
            {t("Compare Two Boards Side by Side", "दो बोर्ड की तुलना करें")}
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[{ val: compareA, set: setCompareA }, { val: compareB, set: setCompareB }].map((sel, idx) => (
              <div key={idx}>
                <label className="text-sm text-muted-foreground mb-1 block">Board {idx + 1}</label>
                <select
                  value={sel.val}
                  onChange={(e) => sel.set(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-cream dark:bg-navy-700 border border-cream-300 dark:border-navy-600 text-navy dark:text-white text-sm"
                >
                  {boards.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left p-3 text-sm text-muted-foreground font-medium w-1/3">Feature</th>
                  <th className="text-left p-3">
                    <span className={`px-3 py-1 rounded-full text-white text-sm font-bold ${colorMap[boardA.color]}`}>{boardA.name}</span>
                  </th>
                  <th className="text-left p-3">
                    <span className={`px-3 py-1 rounded-full text-white text-sm font-bold ${colorMap[boardB.color]}`}>{boardB.name}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFields.map((field, i) => (
                  <tr key={i} className="border-t border-cream-300 dark:border-navy-600">
                    <td className="p-3 text-sm text-muted-foreground">{field.label}</td>
                    <td className="p-3 text-sm text-navy dark:text-white font-medium">{(boardA as any)[field.key]}</td>
                    <td className="p-3 text-sm text-navy dark:text-white font-medium">{(boardB as any)[field.key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quiz */}
        <div className="bg-navy rounded-2xl p-6 md:p-8">
          <h2 className="font-playfair text-2xl font-bold text-white mb-2">
            {t("Which Board is Right for You?", "आपके लिए कौन सा बोर्ड सही है?")}
          </h2>
          <p className="text-white/60 text-sm mb-8">{t("Answer 5 questions — we'll recommend the best board for your situation.", "5 सवालों के जवाब दें — हम आपके लिए सबसे अच्छा बोर्ड सुझाएंगे।")}</p>

          {quizResult ? (
            <div className="text-center">
              <div className="text-gold text-lg font-semibold mb-2">{t("Our Recommendation:", "हमारी सिफारिश:")}</div>
              <div className={`inline-flex px-6 py-3 rounded-2xl text-white text-3xl font-playfair font-bold ${colorMap[boards.find(b=>b.id===quizResult)?.color||"blue"]}`}>
                {boards.find(b=>b.id===quizResult)?.name}
              </div>
              <p className="text-white/70 mt-3 text-sm">{boards.find(b=>b.id===quizResult)?.tagline}</p>
              <button onClick={() => { setQuizAnswers({}); setQuizResult(null); }} className="mt-4 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm">
                {t("Retake Quiz", "फिर से लें")}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {quizQuestions.map((q, qi) => (
                <div key={qi}>
                  <p className="text-white/90 font-medium mb-3">{qi + 1}. {q.q}</p>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        onClick={() => handleQuizAnswer(qi, opt.boards)}
                        className={`px-4 py-2 rounded-lg text-sm transition-all ${
                          quizAnswers[qi]?.includes(opt.boards[0])
                            ? "bg-gold text-navy font-semibold"
                            : "bg-white/10 text-white hover:bg-white/20"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
