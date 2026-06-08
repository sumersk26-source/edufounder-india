"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Users, UserCheck, IndianRupee, Building2, Scale, AlertTriangle, MessageCircle, BookOpen, RotateCcw, Wrench, FileCheck, TrendingUp, ChevronDown, Lightbulb } from "lucide-react";
import { useLang } from "@/context/language-context";

const challenges = [
  {
    id: 1,
    icon: Users,
    titleEn: "Low Admissions in Year 1",
    titleHi: "पहले साल कम प्रवेश",
    problemEn: "Most new schools open with less than 50 students — far below break-even. Parents don't trust a new school without track record.",
    problemHi: "अधिकांश नए स्कूल 50 से कम छात्रों के साथ खुलते हैं।",
    causeEn: "Lack of local brand awareness, no word-of-mouth network, parents prefer established schools for safety.",
    causeHi: "स्थानीय ब्रांड जागरूकता की कमी, कोई शब्द-मुंह नेटवर्क नहीं।",
    solutions: [
      "Start pre-school/nursery 1 year before Class 1 opens — builds trust and pipeline",
      "Offer 30–50% scholarship for Year 1 students — attract early adopters who become ambassadors",
      "Partner with local RWA / residential societies for awareness events 6 months before opening",
      "Do door-to-door visits in target 2km radius — explain your school's USP directly",
      "Hire a dynamic Principal with existing reputation in the area — they bring parent confidence",
    ],
    exampleEn: "Sunrise Public School, Kanpur opened in 2019 with 28 students by offering free admission for Year 1 + 50% scholarship for Year 2. By Year 3, they had 380 students via word-of-mouth.",
  },
  {
    id: 2,
    icon: UserCheck,
    titleEn: "Finding Qualified Teachers",
    titleHi: "योग्य शिक्षक खोजना",
    problemEn: "CBSE requires B.Ed + CTET for TGT/PRT roles. Finding teachers with right qualification AND good teaching quality is hard.",
    problemHi: "CBSE के लिए TGT/PRT भूमिकाओं में B.Ed + CTET की आवश्यकता है।",
    causeEn: "Many B.Ed graduates prefer government job preparation over private school. Salary expectations vs school budget mismatch.",
    causeHi: "कई B.Ed स्नातक सरकारी नौकरी की तैयारी पसंद करते हैं।",
    solutions: [
      "Visit B.Ed / D.El.Ed colleges in your district 3 months before placement season",
      "Offer non-salary perks: free meals, ESI/PF, annual increment guarantee in writing",
      "Partner with local DIET (District Institute of Education & Training) — they have teacher networks",
      "Hire 2–3 teachers who haven't cleared CTET yet — give them 1 year to clear it (sponsor exam fees)",
      "Create a 'Teacher Academy' brand — position your school as a growth destination for young teachers",
    ],
    exampleEn: "Green Meadows School, Jhansi solved teacher shortage by connecting with Bundelkhand University B.Ed department and hosting campus interviews, hiring 4 teachers at ₹14,000/mo with CTET support.",
  },
  {
    id: 3,
    icon: IndianRupee,
    titleEn: "Fee Collection Problems",
    titleHi: "फीस वसूली की समस्याएं",
    problemEn: "20–30% of parents pay fees late. Some don't pay at all in small towns. Cash flow suffers badly.",
    problemHi: "20-30% माता-पिता देर से भुगतान करते हैं। कुछ बिल्कुल नहीं देते।",
    causeEn: "No proper fee collection system. Parents know the school needs students more than they need the school. Seasonal income in rural areas.",
    causeHi: "उचित शुल्क संग्रह प्रणाली नहीं। ग्रामीण क्षेत्रों में मौसमी आय।",
    solutions: [
      "Implement online fee payment (Razorpay / PayU) — reduces friction and creates auto-records",
      "Offer 2–3% discount for annual fee payment in April — most schools miss 30–40% defaulters this way",
      "Send WhatsApp fee reminder 7 days, 3 days, and 1 day before due date",
      "Create a Fee Regulation Committee per state law — it gives legitimacy to collection",
      "Bar TC (Transfer Certificate) issuance until all dues are clear — use only after other measures fail",
    ],
    exampleEn: "Excel Public School, Gwalior switched to WhatsApp reminders + online payment in Year 2. Fee collection improved from 71% to 94% within 3 months.",
  },
  {
    id: 4,
    icon: Building2,
    titleEn: "Competition from Established Schools",
    titleHi: "स्थापित स्कूलों से प्रतिस्पर्धा",
    problemEn: "Nearby CBSE schools with 10+ years of track record, strong results, and brand name make it hard to attract students.",
    problemHi: "10+ साल के ट्रैक रिकॉर्ड वाले CBSE स्कूल आपके लिए छात्र आकर्षित करना मुश्किल बनाते हैं।",
    causeEn: "New school lacks result track record. Parents follow reputation and word-of-mouth from existing parents.",
    causeHi: "नए स्कूल में परिणाम ट्रैक रिकॉर्ड नहीं है।",
    solutions: [
      "Don't compete on price — compete on personal attention (teacher-student ratio 1:20 vs competitor's 1:45)",
      "Focus on co-curricular: robotics, chess, sports, arts — areas established schools neglect",
      "Hire 1–2 teacher poachers from competitor schools — they bring students too",
      "Target dissatisfied parents of competitor schools — school change season is March-April",
      "Publish monthly student achievements on Facebook/WhatsApp — sustained proof of quality",
    ],
    exampleEn: "Morning Star School, Bhopal opened in 2020 next to a 500-student CBSE school. By focusing on Robotics Club and individual attention, they had 250 students by Year 3.",
  },
  {
    id: 5,
    icon: Scale,
    titleEn: "Government Inspections",
    titleHi: "सरकारी निरीक्षण",
    problemEn: "Unexpected visits by DEO, BEO, or state inspectors. Threat of school closure if documents aren't in order.",
    problemHi: "DEO, BEO या राज्य निरीक्षकों की अप्रत्याशित यात्राएं।",
    causeEn: "New schools attract more frequent inspections. Some inspections are adversarial. Document non-compliance.",
    causeHi: "नए स्कूल अधिक बार निरीक्षण आकर्षित करते हैं।",
    solutions: [
      "Maintain 'Inspection Ready Box' — all documents organized, updated, and accessible at all times",
      "Know your DEO/BEO personally — visit their office with sweet box after you get affiliation",
      "Keep UDISE data updated, SMC meeting minutes ready, staff records organized",
      "Do a self-inspection every 6 months using the DEO inspection checklist",
      "Never offer bribe — first offense can close your school. Comply legally.",
    ],
    exampleEn: "A principal in Varanasi was inspection-ready always — maintained a digital folder on tablet with all documents. When surprise inspection came, she showed everything within 10 minutes.",
  },
  {
    id: 6,
    icon: AlertTriangle,
    titleEn: "Running Out of Money",
    titleHi: "पैसे खत्म होना",
    problemEn: "School founders run out of funds by Year 1–2. Construction overrun, delayed affiliation, low enrollment — triple whammy.",
    problemHi: "स्कूल संस्थापक साल 1-2 तक पैसे खत्म कर लेते हैं।",
    causeEn: "No emergency fund. Relying on enrollment revenue before affiliation. Construction cost overrun.",
    causeHi: "कोई आपातकालीन निधि नहीं। संबद्धता से पहले नामांकन राजस्व पर निर्भर।",
    solutions: [
      "Keep 12 months of operating expenses in FD before spending on construction",
      "Apply for education loan BEFORE starting construction — have credit line ready",
      "Start with primary (Class 1–5) only — lower investment, faster affiliation",
      "Charge advance fee for Year 1 enrollment (₹5,000–₹10,000) to build corpus",
      "Contact state education department for infrastructure grants under Samagra Shiksha",
    ],
    exampleEn: "A school founder in Nagpur avoided financial crisis by securing SBI education loan of ₹80 lakh before starting construction, keeping 6 months ops budget in savings account.",
  },
  {
    id: 7,
    icon: MessageCircle,
    titleEn: "Parent Complaints Handling",
    titleHi: "अभिभावक शिकायत प्रबंधन",
    problemEn: "Angry parents spreading negative word-of-mouth after a bad experience with a teacher or event. Social media complaints.",
    problemHi: "एक शिक्षक या घटना के साथ बुरे अनुभव के बाद माता-पिता नकारात्मक प्रचार।",
    causeEn: "Inadequate teacher conduct. Mismanaged PTMs. Child complaint not investigated properly.",
    causeHi: "अपर्याप्त शिक्षक आचरण। PTMs का गलत प्रबंधन।",
    solutions: [
      "Create a formal 'Parent Grievance Redressal System' — all complaints logged and resolved in 7 days",
      "Principal must personally call every complaining parent within 24 hours",
      "Conduct monthly 'Parent Advisory Panel' — involve key parents in school decisions",
      "Train teachers on parent communication — say 'we'll work on it' not 'your child is a problem'",
      "Respond publicly to social media complaints with empathy, not defensiveness",
    ],
    exampleEn: "Principal at Krishna Public School resolved a viral Facebook complaint by calling the parent, investigating genuinely, and posting the resolution — turned a critic into a brand advocate.",
  },
  {
    id: 8,
    icon: BookOpen,
    titleEn: "Board Exam Results Pressure",
    titleHi: "बोर्ड परीक्षा परिणाम दबाव",
    problemEn: "Poor Class 10 / Class 12 board results in Year 2–3 devastate admissions for next year.",
    problemHi: "साल 2-3 में खराब बोर्ड परीक्षा परिणाम अगले साल प्रवेश को नुकसान पहुंचाते हैं।",
    causeEn: "Taking weak students from neighborhood for numbers. Teacher quality issue. Insufficient exam preparation.",
    causeHi: "संख्या के लिए पड़ोस से कमजोर छात्रों को लेना।",
    solutions: [
      "Don't open Class 9 until you have strong PGT faculty in all core subjects",
      "Start board exam preparation from Class 8 — don't rush in Class 10",
      "Conduct monthly unit tests from August (Class 10/12) with board-pattern papers",
      "Partner with a coaching institute for special classes for weak students",
      "Be selective about which students you retain in Class 9 — results are long-term brand",
    ],
    exampleEn: "New Horizon School, Ranchi delayed opening Class 9 by 2 years, hired experienced PGTs first. First batch 100% pass with 82% average — doubled admissions next year.",
  },
  {
    id: 9,
    icon: RotateCcw,
    titleEn: "Staff Attrition",
    titleHi: "स्टाफ का जाना",
    problemEn: "Losing 3–5 teachers mid-year disrupts academic continuity and shakes parent confidence.",
    problemHi: "साल के बीच में 3-5 शिक्षकों को खोना शैक्षणिक निरंतरता को बाधित करता है।",
    causeEn: "Government job selection. Better salary elsewhere. Poor work environment. No growth path.",
    causeHi: "सरकारी नौकरी चयन। कहीं और बेहतर वेतन।",
    solutions: [
      "Bond new teachers with a 1-year agreement (not legally enforceable but creates moral commitment)",
      "Pay salaries on the 1st of every month — no exceptions",
      "Create a teacher career ladder — PRT → Senior PRT → Activity Coordinator → Vice Principal",
      "Fund CTET / B.Ed for teachers who don't have it yet",
      "Give annual increment PUBLICLY in August assembly — social recognition matters",
    ],
    exampleEn: "A school in Patna reduced attrition from 40% to 12% by introducing 'Teacher Growth Fund' — ₹5,000/year per teacher for professional development, and a public increment ceremony.",
  },
  {
    id: 10,
    icon: Wrench,
    titleEn: "Building Maintenance Costs",
    titleHi: "भवन रखरखाव लागत",
    problemEn: "Leaky roofs, broken electrical, damaged flooring — maintenance eats into profits from Year 3 onwards.",
    problemHi: "छत का रिसाव, टूटी बिजली, क्षतिग्रस्त फर्श — रखरखाव साल 3 से लाभ खा जाता है।",
    causeEn: "Skimping on construction quality. No annual maintenance budget. Reactive vs preventive maintenance.",
    causeHi: "निर्माण गुणवत्ता में कमी। कोई वार्षिक रखरखाव बजट नहीं।",
    solutions: [
      "Don't reduce construction cost on foundation/roof/waterproofing — they're the most expensive to fix later",
      "Budget 1–2% of building value annually for maintenance from Year 1",
      "Hire a handyman (part-time) on retainer — cheaper than emergency repairs",
      "Student deposit system (₹2,000–₹5,000 refundable) covers classroom damage",
      "Annual summer break maintenance audit — fix everything before school reopens",
    ],
    exampleEn: "A school in Allahabad saved ₹3 lakh by switching from reactive maintenance to annual contracts with local plumber, electrician, and carpenter at ₹15,000/month combined retainer.",
  },
  {
    id: 11,
    icon: FileCheck,
    titleEn: "RTE Compliance Burden",
    titleHi: "RTE अनुपालन का बोझ",
    problemEn: "Managing 25% EWS admissions, their documentation, and annual reimbursement from government is complex.",
    problemHi: "25% EWS प्रवेश, उनके दस्तावेज़ और सरकार से वार्षिक प्रतिपूर्ति का प्रबंधन जटिल है।",
    causeEn: "Documentation-heavy process. Government portals are unstable. Reimbursement comes late.",
    causeHi: "दस्तावेज़-भारी प्रक्रिया। सरकारी पोर्टल अस्थिर हैं।",
    solutions: [
      "Dedicate one admin staff for RTE management from Day 1",
      "Collect all EWS documents at admission — don't chase parents later",
      "File reimbursement claims quarterly (don't wait for annual)",
      "Join school association in your district — collective RTE reimbursement advocacy is effective",
      "Plan cash flow WITHOUT RTE reimbursement — treat it as bonus income",
    ],
    exampleEn: "A school principal in Nashik created a dedicated Google Sheet for all 47 RTE students with document status, submitted claims quarterly, recovered ₹8.4 lakh in 2 years that most schools lose.",
  },
  {
    id: 12,
    icon: TrendingUp,
    titleEn: "Keeping Up with NEP 2020",
    titleHi: "NEP 2020 के साथ बने रहना",
    problemEn: "NEP 2020 brought massive curriculum changes. Schools not adapting lose CBSE compliance and parent confidence.",
    problemHi: "NEP 2020 ने बड़े पाठ्यक्रम परिवर्तन लाए। अनुकूलन न करने वाले स्कूल CBSE अनुपालन और अभिभावक विश्वास खो देते हैं।",
    causeEn: "Old teachers resistant to change. No training budget. Principal not updated with circulars.",
    causeHi: "पुराने शिक्षक बदलाव का विरोध। कोई प्रशिक्षण बजट नहीं।",
    solutions: [
      "Subscribe to CBSE Academic circular updates (free at cbseacademic.nic.in)",
      "Send Principal to CBSE capacity building workshops annually",
      "Join local CBSE school association — share training cost",
      "Implement one NEP change per term — don't try all at once",
      "Show NEP compliance to parents at Parent Day — becomes a competitive advantage",
    ],
    exampleEn: "A CBSE school in Dehradun marketed 'NEP 2020 Compliant School' on their admission brochure — got 40 extra admissions in 2022 from parents specifically looking for NEP schools.",
  },
];

export default function ChallengesPage() {
  const { lang, t } = useLang();
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(212,160,23,0.12)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("12 Common Challenges — With Real Solutions", "12 सामान्य चुनौतियाँ — वास्तविक समाधान के साथ")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            {t("Every school founder faces these challenges. Read the problem, root cause, and 5 proven solutions for each.", "हर स्कूल संस्थापक इन चुनौतियों का सामना करता है।")}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {challenges.map((c, i) => {
            const isOpen = expanded === c.id;
            const Icon = c.icon;

            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`rounded-2xl border overflow-hidden transition-all ${isOpen ? "border-gold/40 shadow-lg" : "border-cream-300 dark:border-navy-600 hover:border-gold/20"} bg-white dark:bg-navy-800`}
              >
                <button onClick={() => setExpanded(isOpen ? null : c.id)} className="w-full text-left p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 dark:bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-md">#{c.id}</span>
                    </div>
                    <h3 className="font-playfair font-bold text-navy dark:text-white text-lg">
                      {lang === "hi" ? c.titleHi : c.titleEn}
                    </h3>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 pb-6">
                    <div className="border-t border-cream-300 dark:border-navy-600 pt-5 space-y-5">
                      {/* Problem & Cause */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                          <div className="text-xs font-bold text-red-600 dark:text-red-400 mb-2">THE PROBLEM</div>
                          <p className="text-sm text-red-900 dark:text-red-200">{lang === "hi" ? c.problemHi : c.problemEn}</p>
                        </div>
                        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                          <div className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-2">ROOT CAUSE</div>
                          <p className="text-sm text-amber-900 dark:text-amber-200">{lang === "hi" ? c.causeHi : c.causeEn}</p>
                        </div>
                      </div>

                      {/* Solutions */}
                      <div>
                        <h4 className="font-semibold text-navy dark:text-white mb-3 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-gold" />
                          {t("5 Proven Solutions", "5 सिद्ध समाधान")}
                        </h4>
                        <div className="space-y-2">
                          {c.solutions.map((s, j) => (
                            <div key={j} className="flex items-start gap-3 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-xl px-4 py-3">
                              <span className="w-6 h-6 rounded-full bg-green-500 text-white text-xs flex items-center justify-center flex-shrink-0 font-bold mt-0.5">{j + 1}</span>
                              <p className="text-sm text-green-900 dark:text-green-200">{s}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Real Example */}
                      <div className="bg-navy/5 dark:bg-white/5 border border-navy/10 dark:border-white/10 rounded-xl p-4">
                        <div className="text-xs font-bold text-navy dark:text-white mb-2">REAL EXAMPLE</div>
                        <p className="text-sm text-muted-foreground italic">{c.exampleEn}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 bg-navy rounded-2xl p-8 text-center">
          <h3 className="font-playfair text-2xl font-bold text-white mb-3">
            {t("Don't Face These Alone", "अकेले मत झेलें इन्हें")}
          </h3>
          <p className="text-white/60 mb-6">{t("Download our free School Launch Checklist and Investment Calculator to plan better.", "हमारी मुफ्त School Launch Checklist और Investment Calculator डाउनलोड करें।")}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/checklist" className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold transition-all">
              {t("Get Checklist", "चेकलिस्ट पाएं")}
            </Link>
            <Link href="/downloads" className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold transition-all">
              {t("Free Downloads", "मुफ्त डाउनलोड")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
