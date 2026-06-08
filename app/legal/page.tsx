"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle, FileText, Scale, Building2, ChevronDown, ExternalLink } from "lucide-react";
import { useLang } from "@/context/language-context";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const entityTypes = [
  {
    id: "society",
    icon: Scale,
    title: "Society Registration",
    titleHi: "सोसायटी पंजीकरण",
    act: "Societies Registration Act, 1860",
    popular: true,
    members: "Minimum 7 members",
    registrar: "Registrar of Societies (State Govt.)",
    time: "30–90 days",
    fee: "₹1,000–₹10,000 depending on state",
    pros: ["Most accepted by CBSE/ICSE for school affiliation", "Easy to manage with elected office bearers", "Clear governance structure (MOA + Bye-Laws)", "Can dissolve and reform if needed"],
    cons: ["Annual renewal of registration needed in some states", "Requires minimum 7 members at all times", "Internal disputes can complicate management"],
    steps: [
      "Draft Memorandum of Association (MOA) with education as primary objective",
      "Draft Bye-Laws governing the society",
      "Conduct founding general body meeting with 7+ members",
      "Pass resolution to form the society",
      "File application with Registrar of Societies in your state",
      "Attach prescribed fee, MOA, Bye-Laws, ID proofs of all members",
      "Registrar reviews and may ask for clarifications",
      "Certificate of Registration issued (within 30–90 days)",
      "Apply for PAN in society name",
      "Open bank account in society name",
    ],
    documents: ["Memorandum of Association (MOA)", "Bye-Laws", "Resolution of the governing body", "ID proof (Aadhaar/PAN) of all members", "Passport-size photos of all members", "Address proof of registered office", "Application fee (DD/Challan)"],
  },
  {
    id: "trust",
    icon: FileText,
    title: "Trust Registration",
    titleHi: "ट्रस्ट पंजीकरण",
    act: "Indian Trusts Act, 1882 (Private Trust) / State Public Trust Act",
    popular: false,
    members: "Minimum 2 trustees",
    registrar: "Sub-Registrar of Assurances",
    time: "7–30 days (after deed drafting)",
    fee: "Stamp duty on property value + ₹5,000–₹25,000",
    pros: ["Simpler governance — fewer members needed", "Perpetual existence — continues beyond trustees", "Preferred in some states like Maharashtra (MTC)", "Less compliance burden"],
    cons: ["Trust Deed amendment requires all trustees' consent", "Stamp duty can be significant", "Less common in Northern India (Society preferred)", "Sub-Registrar process can be slower in some districts"],
    steps: [
      "Decide trustee names and their roles (Trustee, Managing Trustee, Secretary)",
      "Draft Trust Deed with education as primary objective",
      "Get Trust Deed notarized (if private trust)",
      "For Public Trust — go to Sub-Registrar office",
      "Both settlor and trustee must be present for registration",
      "Pay stamp duty (varies by state and property value)",
      "Sub-Registrar registers the Trust Deed",
      "Get certified copy of registered Trust Deed",
      "Apply for PAN, open bank account",
    ],
    documents: ["Trust Deed (notarized)", "ID proof of all trustees", "Address proof of registered office", "Property details if trust has property", "Stamp duty payment receipt"],
  },
  {
    id: "section8",
    icon: Building2,
    title: "Section 8 Company",
    titleHi: "सेक्शन 8 कंपनी",
    act: "Companies Act, 2013 (Section 8)",
    popular: false,
    members: "Minimum 2 directors (private) or 3 (public)",
    registrar: "Registrar of Companies (ROC), Ministry of Corporate Affairs",
    time: "30–60 days",
    fee: "₹2,000–₹10,000 (depending on authorized capital)",
    pros: ["Highest credibility — corporate structure", "Better for seeking large CSR/grants", "Easy to add/remove directors", "Annual returns filed digitally — transparent"],
    cons: ["More compliance — annual ROC filings", "Complex to dissolve", "Audited accounts required every year", "Less familiar to state education departments in some regions"],
    steps: [
      "Obtain Digital Signature Certificate (DSC) for all directors",
      "Apply for Director Identification Number (DIN) for each director",
      "Reserve company name (RUN form on MCA portal)",
      "Draft MOA (education as main objective) and AOA",
      "Apply for Section 8 license (INC-12 form)",
      "File incorporation form (SPICe+) with MOA, AOA",
      "ROC issues Certificate of Incorporation",
      "Apply for PAN, TAN, GST (if applicable)",
      "Open current account in company name",
    ],
    documents: ["MOA and AOA", "DSC of all directors", "DIN proof", "Address proof of registered office (NOC from property owner)", "ID proof of directors", "Utility bill as address proof"],
  },
];

const stateNOC = [
  {
    state: "Maharashtra",
    authority: "School Education & Sports Department, Mumbai",
    portal: "schooledu.maharashtra.gov.in",
    process: "Apply to District Education Officer (DEO). Inspection by DEO team. Forward to Divisional Education Board. Final approval from State Director of Education.",
    time: "3–6 months",
    essentiality: "Yes — must prove no adequate school within 1 km",
  },
  {
    state: "Uttar Pradesh",
    authority: "Basic Education Department / Secondary Education Department, Lucknow",
    portal: "upmsp.edu.in",
    process: "Apply to District Basic Education Officer (DBEO) for primary schools. Additional Director of Education for secondary. State level approval for new schools.",
    time: "4–8 months",
    essentiality: "Checked by DEO during inspection",
  },
  {
    state: "Madhya Pradesh",
    authority: "School Education Department, Bhopal",
    portal: "schooleducation.mp.gov.in",
    process: "Online application on PRISM portal. District Education Officer inspection. Collector certificate. Director of Education approval.",
    time: "3–5 months",
    essentiality: "Required for some categories",
  },
  {
    state: "Gujarat",
    authority: "Gujarat Secondary and Higher Secondary Education Board",
    portal: "sebexam.org",
    process: "Apply to District Education Officer. Inspection of premises. GSHSEB forwards to state. Government approval.",
    time: "2–5 months",
    essentiality: "Checked at district level",
  },
  {
    state: "Delhi",
    authority: "Directorate of Education (DoE), GNCT of Delhi",
    portal: "edudel.nic.in",
    process: "Online application to DoE. Education Officer inspection. DoE approval required. Very competitive — limited permissions granted.",
    time: "6–18 months",
    essentiality: "Strict requirement — Delhi is saturated",
  },
  {
    state: "Rajasthan",
    authority: "Rajasthan Board of Secondary Education (RBSE) / Basic Education Dept",
    portal: "rajeduboard.rajasthan.gov.in",
    process: "Apply to District Education Officer. Block Education Officer inspection. RBSE approval for secondary. State approval.",
    time: "3–6 months",
    essentiality: "Checked at block level",
  },
];

export default function LegalPage() {
  const { lang, t } = useLang();
  const [activeEntity, setActiveEntity] = useState("society");
  const [expandedState, setExpandedState] = useState<string | null>(null);

  const entity = entityTypes.find((e) => e.id === activeEntity)!;

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      {/* Header */}
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,160,23,0.1)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("Complete Legal Guide for School Founders", "स्कूल संस्थापकों के लिए पूर्ण कानूनी गाइड")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            {t("Society vs Trust vs Section 8, state NOC process, RTE compliance, 80G/12A registration — everything legal in one place.", "सोसायटी vs ट्रस्ट vs सेक्शन 8, राज्य NOC प्रक्रिया, RTE अनुपालन।")}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Entity Selection */}
        <section className="mb-14">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6">
            {t("Step 1: Choose Your Legal Entity", "चरण 1: अपनी कानूनी संस्था चुनें")}
          </h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {entityTypes.map((e) => (
              <button
                key={e.id}
                onClick={() => setActiveEntity(e.id)}
                className={`relative px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                  activeEntity === e.id ? "bg-navy text-white dark:bg-gold dark:text-navy shadow-lg" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"
                }`}
              >
                {e.title}
                {e.popular && <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-gold text-navy text-xs font-bold rounded-full">Popular</span>}
              </button>
            ))}
          </div>

          <motion.div key={activeEntity} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 overflow-hidden">
            <div className="bg-navy p-6 text-white">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <entity.icon className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1">
                  <h3 className="font-playfair text-2xl font-bold">{lang === "hi" ? entity.titleHi : entity.title}</h3>
                  <p className="text-white/70 text-sm mt-1">Governed by: {entity.act}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                {[
                  { label: "Members Required", value: entity.members },
                  { label: "Registered With", value: entity.registrar },
                  { label: "Time", value: entity.time },
                  { label: "Fee", value: entity.fee },
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 rounded-xl p-3">
                    <div className="text-white/50 text-xs">{item.label}</div>
                    <div className="text-white font-medium text-sm mt-0.5">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 grid md:grid-cols-3 gap-6">
              {/* Steps */}
              <div className="md:col-span-1">
                <h4 className="font-semibold text-navy dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 text-xs flex items-center justify-center font-bold">✓</span>
                  {t("Registration Steps", "पंजीकरण चरण")}
                </h4>
                <ol className="space-y-2">
                  {entity.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                      <span className="w-4 h-4 rounded-full bg-navy/10 dark:bg-white/10 text-navy dark:text-white text-xs flex items-center justify-center flex-shrink-0 font-bold mt-0.5">{i+1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Documents */}
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-500" />
                  {t("Documents Needed", "आवश्यक दस्तावेज़")}
                </h4>
                <ul className="space-y-2">
                  {entity.documents.map((doc, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pros/Cons */}
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-3">Pros & Cons</h4>
                <div className="space-y-2 mb-4">
                  {entity.pros.map((p, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-green-700 dark:text-green-400">
                      <CheckCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      {p}
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {entity.cons.map((c, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-red-600 dark:text-red-400">
                      <div className="w-3.5 h-3.5 rounded-full border border-red-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-1.5 h-0.5 bg-red-400" />
                      </div>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* State NOC */}
        <section className="mb-14">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-2">
            {t("Step 2: State-wise NOC Process", "चरण 2: राज्यवार NOC प्रक्रिया")}
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            {t("NOC process varies by state. Here are 6 major states:", "NOC प्रक्रिया राज्य के अनुसार अलग है।")}
          </p>
          <div className="space-y-3">
            {stateNOC.map((state) => (
              <div key={state.state} className="bg-white dark:bg-navy-800 rounded-xl border border-cream-300 dark:border-navy-600 overflow-hidden">
                <button
                  onClick={() => setExpandedState(expandedState === state.state ? null : state.state)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-cream dark:hover:bg-navy-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy/10 dark:bg-white/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-navy dark:text-white">{state.state.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-navy dark:text-white">{state.state}</div>
                      <div className="text-xs text-muted-foreground">{state.authority}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gold font-medium hidden sm:block">{state.time}</span>
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedState === state.state ? "rotate-180" : ""}`} />
                  </div>
                </button>
                {expandedState === state.state && (
                  <div className="px-4 pb-4 border-t border-cream-300 dark:border-navy-600">
                    <div className="grid sm:grid-cols-2 gap-4 mt-4">
                      <div>
                        <div className="text-xs font-semibold text-muted-foreground mb-1">NOC PROCESS</div>
                        <p className="text-sm text-navy dark:text-white/80">{state.process}</p>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="text-xs font-semibold text-muted-foreground mb-1">TIME REQUIRED</div>
                          <div className="text-sm font-medium text-gold">{state.time}</div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-muted-foreground mb-1">ESSENTIALITY CERT</div>
                          <div className="text-sm text-navy dark:text-white/80">{state.essentiality}</div>
                        </div>
                        <a href="#" className="inline-flex items-center gap-1 text-xs text-gold hover:underline">
                          {state.portal} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* RTE & Tax */}
        <section className="mb-14 grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-6">
            <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4">
              {t("12A & 80G Registration", "12A और 80G पंजीकरण")}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              12A gives income tax exemption to the school entity. 80G allows donors to claim 50% tax deduction — essential for attracting CSR and donations.
            </p>
            {[
              "Apply to local Principal Commissioner of Income Tax",
              "File Form 10A (12A) and Form 10G (80G) on income tax portal",
              "Attach MOA/Trust Deed, PAN, bank statements",
              "Commissioner may call for hearing",
              "12A typically granted within 3 months",
              "80G granted simultaneously or shortly after",
              "Mandatory for most CBSE/ICSE affiliation + government grants",
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground mb-2">
                <div className="w-4 h-4 rounded-full bg-forest/10 text-forest text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">{i+1}</div>
                {s}
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-6">
            <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4">
              {t("UDISE+ Code", "UDISE+ कोड")}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              UDISE (Unified District Information System for Education) code is a unique 11-digit identifier for every school in India. Mandatory for recognition, government grants, and teacher salaries.
            </p>
            {[
              "Visit udiseplus.gov.in to register your school",
              "Fill school details: location, infrastructure, staff, enrollment",
              "District Education Officer verifies the data",
              "UDISE code assigned (typically within 2–4 weeks)",
              "Update UDISE data annually (October–November)",
              "Required for Samagra Shiksha grants",
              "Required for PM POSHAN (mid-day meal) scheme",
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground mb-2">
                <div className="w-4 h-4 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">{i+1}</div>
                {s}
              </div>
            ))}
          </div>
        </section>

        {/* RTE Compliance */}
        <section className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6">
          <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-600" />
            {t("RTE Act 2009 — Key Compliance Requirements", "RTE अधिनियम 2009 — मुख्य अनुपालन आवश्यकताएं")}
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "25% seats reserved for EWS children (Section 12(1)(c))",
              "No capitation fee or screening at admission for Grades 1–8",
              "No detention policy until Class 8 (no child fails)",
              "Classroom minimum 25 sq meter area",
              "Separate toilet for boys and girls",
              "Pupil-Teacher Ratio: 30:1 (Class 1–5), 35:1 (Class 6–8)",
              "School Management Committee (SMC) mandatory",
              "All teachers must have CTET/STET (since 2011)",
              "No corporal punishment — zero tolerance",
              "Mid-Day Meal (if applicable) — proper hygienic kitchen",
              "Annual school inspection by District Education Officer",
              "Maintain admission register, log books, service records",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-amber-900 dark:text-amber-200">
                <CheckCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
