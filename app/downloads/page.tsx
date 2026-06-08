"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Download, FileText, Table2, FileSpreadsheet, ClipboardList, Users, DollarSign, Calendar, BookOpen, CheckCircle } from "lucide-react";
import { useLang } from "@/context/language-context";

const downloads = [
  {
    id: 1,
    icon: ClipboardList,
    titleEn: "School Launch Checklist",
    titleHi: "स्कूल लॉन्च चेकलिस्ट",
    format: "PDF",
    color: "bg-blue-500",
    size: "2.1 MB",
    descEn: "Complete 30-point checklist across 6 categories with priority levels. Print-ready format.",
    descHi: "प्राथमिकता स्तरों के साथ 6 श्रेणियों में 30-अंक चेकलिस्ट।",
    includes: ["6 categories: Planning, Legal, Land, Approvals, Staff, Launch", "Priority levels (Critical / Important / Optional)", "Document reference for each item", "Signature/date column for accountability"],
    tag: "Most Downloaded",
  },
  {
    id: 2,
    icon: Table2,
    titleEn: "Investment Calculator Template",
    titleHi: "निवेश कैलकुलेटर टेम्पलेट",
    format: "Excel",
    color: "bg-green-500",
    size: "1.8 MB",
    descEn: "Excel calculator with pre-built formulas for school investment, revenue, and break-even analysis.",
    descHi: "स्कूल निवेश, राजस्व और ब्रेक-इवन विश्लेषण के लिए Excel कैलकुलेटर।",
    includes: ["3-year financial projection model", "Revenue calculator with fee scenarios", "Break-even analysis by enrollment", "Funding mix planning sheet"],
    tag: "Most Useful",
  },
  {
    id: 3,
    icon: FileText,
    titleEn: "Society Registration MOA Template",
    titleHi: "सोसायटी पंजीकरण MOA टेम्पलेट",
    format: "Word",
    color: "bg-purple-500",
    size: "320 KB",
    descEn: "Legally reviewed Memorandum of Association template for educational society registration.",
    descHi: "शैक्षिक सोसायटी पंजीकरण के लिए MOA टेम्पलेट।",
    includes: ["All mandatory clauses for educational trust", "Objectives clause covering education, training, research", "Governance structure with roles", "Dissolution clause as required by law"],
    tag: "Legal Essential",
  },
  {
    id: 4,
    icon: FileSpreadsheet,
    titleEn: "School Fee Structure Template",
    titleHi: "स्कूल शुल्क संरचना टेम्पलेट",
    format: "Excel",
    color: "bg-amber-500",
    size: "780 KB",
    descEn: "Complete fee structure template with tuition, transport, uniform, exam, and activity fees.",
    descHi: "ट्यूशन, परिवहन, वर्दी, परीक्षा और गतिविधि शुल्क के साथ पूरी शुल्क संरचना।",
    includes: ["Fee heads: tuition, transport, uniform, lab, exam, activity", "Fee regulation compliance notes", "City-tier benchmarks built in", "Annual increase calculator"],
    tag: null,
  },
  {
    id: 5,
    icon: ClipboardList,
    titleEn: "Student Admission Form Template",
    titleHi: "छात्र प्रवेश फॉर्म टेम्पलेट",
    format: "Word",
    color: "bg-cyan-500",
    size: "450 KB",
    descEn: "Complete student admission form with parent consent, emergency contact, and health information.",
    descHi: "अभिभावक सहमति, आपातकालीन संपर्क और स्वास्थ्य जानकारी के साथ प्रवेश फॉर्म।",
    includes: ["Student personal details section", "Parent/guardian information", "Previous school details", "Health & medical history", "RTE documentation checklist"],
    tag: null,
  },
  {
    id: 6,
    icon: Users,
    titleEn: "Teacher Appointment Letter Template",
    titleHi: "शिक्षक नियुक्ति पत्र टेम्पलेट",
    format: "Word",
    color: "bg-rose-500",
    size: "290 KB",
    descEn: "Legally compliant teacher appointment letter with salary, terms, and code of conduct.",
    descHi: "वेतन, शर्तों और आचार संहिता के साथ शिक्षक नियुक्ति पत्र।",
    includes: ["All mandatory employment terms", "Probation period clause", "Code of conduct section", "ESI/PF enrollment confirmation", "Non-disclosure clause"],
    tag: "HR Essential",
  },
  {
    id: 7,
    icon: Calendar,
    titleEn: "SMC Meeting Minutes Template",
    titleHi: "SMC बैठक कार्यवृत्त टेम्पलेट",
    format: "Word",
    color: "bg-indigo-500",
    size: "180 KB",
    descEn: "School Management Committee meeting minutes template per RTE Act requirements.",
    descHi: "RTE अधिनियम आवश्यकताओं के अनुसार SMC बैठक कार्यवृत्त टेम्पलेट।",
    includes: ["Attendance roster for SMC members", "Agenda items per RTE norms", "Resolution format", "Action items tracking", "Chairman signature block"],
    tag: "Compliance",
  },
  {
    id: 8,
    icon: DollarSign,
    titleEn: "Annual School Budget Template",
    titleHi: "वार्षिक स्कूल बजट टेम्पलेट",
    format: "Excel",
    color: "bg-teal-500",
    size: "1.2 MB",
    descEn: "Complete Year 1–3 school budget template with salary, ops, maintenance, and capex sections.",
    descHi: "वेतन, संचालन, रखरखाव और capex अनुभागों के साथ साल 1-3 बजट टेम्पलेट।",
    includes: ["Staff salary budgeting with increments", "Utility and maintenance cost planner", "Capital expenditure tracker", "Revenue vs expense dashboard", "Cash flow statement"],
    tag: null,
  },
];

const formatColors: Record<string, string> = {
  PDF: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  Excel: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  Word: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
};

export default function DownloadsPage() {
  const { lang, t } = useLang();
  const [downloaded, setDownloaded] = useState<Set<number>>(new Set());

  const handleDownload = (id: number) => {
    setDownloaded((prev) => new Set([...prev, id]));
    // In production, this would trigger actual file download
    alert(lang === "hi" ? "डाउनलोड जल्द आ रहा है! कृपया अपना ईमेल दर्ज करें।" : "Download coming soon! This is a demo — in production, files will be delivered to your email.");
  };

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_30%,rgba(212,160,23,0.12)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("Free Downloads for School Founders", "स्कूल संस्थापकों के लिए मुफ्त डाउनलोड")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto mb-6">
            {t("8 professional templates to kickstart your school journey. All free, all India-specific.", "8 पेशेवर टेम्पलेट आपकी स्कूल यात्रा शुरू करने के लिए। सभी मुफ्त, सभी भारत-विशिष्ट।")}
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 text-gold text-sm">
            <CheckCircle className="w-4 h-4" />
            {t("100% Free — No credit card required", "100% मुफ्त — कोई क्रेडिट कार्ड नहीं")}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {downloads.map((dl, i) => {
            const Icon = dl.icon;
            const isDownloaded = downloaded.has(dl.id);

            return (
              <motion.div
                key={dl.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 overflow-hidden hover:border-gold/40 hover:shadow-lg transition-all group"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${dl.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      {dl.tag && (
                        <span className="px-2 py-0.5 rounded-full bg-gold/10 text-gold text-xs font-medium border border-gold/20">{dl.tag}</span>
                      )}
                      <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${formatColors[dl.format]}`}>{dl.format}</span>
                    </div>
                  </div>

                  <h3 className="font-playfair font-bold text-navy dark:text-white text-lg mb-2">
                    {lang === "hi" ? dl.titleHi : dl.titleEn}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {lang === "hi" ? dl.descHi : dl.descEn}
                  </p>

                  <div className="mb-4">
                    <div className="text-xs font-semibold text-navy dark:text-white mb-2">{t("What's Inside:", "अंदर क्या है:")}</div>
                    <ul className="space-y-1">
                      {dl.includes.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-cream-300 dark:border-navy-600">
                    <span className="text-xs text-muted-foreground">{dl.size}</span>
                    <button
                      onClick={() => handleDownload(dl.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        isDownloaded
                          ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                          : "bg-gold hover:bg-gold-400 text-navy hover:shadow-md hover:-translate-y-0.5"
                      }`}
                    >
                      {isDownloaded ? (
                        <><CheckCircle className="w-4 h-4" /> {t("Downloaded", "डाउनलोड हुआ")}</>
                      ) : (
                        <><Download className="w-4 h-4" /> {t("Download Free", "मुफ्त डाउनलोड")}</>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Newsletter signup for downloads */}
        <div className="mt-14 bg-navy rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <BookOpen className="w-12 h-12 text-gold mx-auto mb-4" />
            <h2 className="font-playfair text-3xl font-bold text-white mb-3">
              {t("Get All 8 Templates + Bonus Guide", "सभी 8 टेम्पलेट + बोनस गाइड प्राप्त करें")}
            </h2>
            <p className="text-white/70 mb-6">
              {t("Enter your email to receive all templates + our exclusive 'First 100 Students' playbook.", "सभी टेम्पलेट + हमारी 'First 100 Students' प्लेबुक प्राप्त करने के लिए ईमेल दर्ज करें।")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t("Your email address", "आपका ईमेल पता")}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-gold"
              />
              <button className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold transition-all">
                {t("Send to Me", "मुझे भेजें")}
              </button>
            </div>
            <p className="text-white/30 text-xs mt-3">{t("Delivered instantly to your inbox. No spam.", "तुरंत आपके इनबॉक्स में। कोई स्पैम नहीं।")}</p>
          </div>
        </div>

        {/* Resource links */}
        <div className="mt-10">
          <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4">
            {t("Official Government Resources", "आधिकारिक सरकारी संसाधन")}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: "CBSE Affiliation Portal", url: "cbseaff.nic.in", desc: "Apply for CBSE school affiliation" },
              { name: "UDISE+ Portal", url: "udiseplus.gov.in", desc: "School data registration & UDISE code" },
              { name: "RTE Act Document", url: "rte.mhrd.gov.in", desc: "Right to Education Act 2009 full text" },
              { name: "MCA Portal (Section 8)", url: "mca.gov.in", desc: "Section 8 Company registration" },
              { name: "NCERT Books", url: "ncert.nic.in", desc: "Free NCERT textbooks download" },
              { name: "Samagra Shiksha", url: "samagrashiksha.in", desc: "Government school grants & schemes" },
            ].map((link, i) => (
              <a key={i} href={`https://${link.url}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-white dark:bg-navy-800 rounded-xl border border-cream-300 dark:border-navy-600 p-3 hover:border-gold/40 hover:shadow-sm transition-all group">
                <div className="w-8 h-8 rounded-lg bg-navy/10 dark:bg-white/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-navy dark:text-white" />
                </div>
                <div>
                  <div className="font-medium text-navy dark:text-white text-sm group-hover:text-gold transition-colors">{link.name}</div>
                  <div className="text-xs text-muted-foreground">{link.desc}</div>
                  <div className="text-xs text-gold/70 font-mono mt-0.5">{link.url}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
