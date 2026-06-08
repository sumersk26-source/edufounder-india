"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Users, CheckCircle, Star, AlertTriangle, Briefcase, Heart } from "lucide-react";
import { useLang } from "@/context/language-context";

const staffRoles = [
  {
    role: "Principal",
    category: "leadership",
    qualification: "Master's Degree + B.Ed / M.Ed (preferred) + Minimum 5 years teaching experience + 2 years as Vice Principal/HOD",
    ctet: "Not required (but preferred)",
    salaryRange: "₹40,000–₹80,000/month",
    salaryTier2: "₹28,000–₹55,000/month",
    salaryTier3: "₹18,000–₹35,000/month",
    responsibilities: ["Academic leadership and curriculum planning", "Staff management and appraisal", "Parent-community relations", "Board compliance and inspection readiness", "Annual budget and planning"],
    interviewQ: ["How would you handle a parent complaint about a teacher?", "What is your strategy for improving board exam results?", "How do you motivate underperforming teachers?"],
    where: ["Education leadership job portals", "Transfer from established school", "B.Ed faculty with school experience"],
  },
  {
    role: "Vice Principal / HOD",
    category: "leadership",
    qualification: "PG in relevant subject + B.Ed + 3–5 years teaching + track record of results",
    ctet: "Not required",
    salaryRange: "₹25,000–₹50,000/month",
    salaryTier2: "₹18,000–₹35,000/month",
    salaryTier3: "₹14,000–₹25,000/month",
    responsibilities: ["Supervise teachers in assigned department", "Plan department academic calendar", "Handle student discipline", "Support Principal in administration"],
    interviewQ: ["How do you ensure teacher lesson plans are followed?", "Describe your most successful exam strategy."],
    where: ["Internal promotion from senior teachers", "NaukriGuru.com", "Teachmint teacher network"],
  },
  {
    role: "PGT (Post Graduate Teacher)",
    category: "teaching",
    qualification: "PG (55%+ marks) in relevant subject + B.Ed. Teaches Class 11–12.",
    ctet: "Not mandatory (CTET Paper 2 if available)",
    salaryRange: "₹25,000–₹45,000/month",
    salaryTier2: "₹16,000–₹30,000/month",
    salaryTier3: "₹12,000–₹22,000/month",
    responsibilities: ["Teach 30–35 periods per week", "Prepare students for board exams", "Maintain lesson plans", "Conduct remedial classes", "Participate in PTMs"],
    interviewQ: ["Take a 10-minute demo class on a topic of your choice.", "How do you differentiate for slow and fast learners?", "What is your pass percentage in last school?"],
    where: ["NaukriGuru.com", "TeacherOn.com", "WhatsApp local teacher groups", "B.Ed/M.Ed college placement cells"],
  },
  {
    role: "TGT (Trained Graduate Teacher)",
    category: "teaching",
    qualification: "Graduation (50%+) + B.Ed. Teaches Class 6–10. CTET Paper 2 mandatory for compliance.",
    ctet: "CTET Paper 2 / State TET (Mandatory)",
    salaryRange: "₹18,000–₹35,000/month",
    salaryTier2: "₹12,000–₹22,000/month",
    salaryTier3: "₹8,000–₹15,000/month",
    responsibilities: ["Teach assigned subject for Class 6–10", "Prepare weekly lesson plans", "Assess students through CCE", "Participate in activities and sports"],
    interviewQ: ["What is CCE and how do you implement it?", "Give a 10-minute demo of a Class 8 lesson.", "How do you handle a disruptive student?"],
    where: ["TeacherOn.com", "Local B.Ed college placement", "Facebook groups (Teacher Jobs Delhi/UP/Maharashtra)", "LinkedIn"],
  },
  {
    role: "PRT (Primary Teacher)",
    category: "teaching",
    qualification: "Intermediate + D.El.Ed (2-year) or B.Ed. Teaches Class 1–5. CTET Paper 1 mandatory.",
    ctet: "CTET Paper 1 (Mandatory per NCTE norms)",
    salaryRange: "₹12,000–₹22,000/month",
    salaryTier2: "₹8,000–₹15,000/month",
    salaryTier3: "₹6,000–₹12,000/month",
    responsibilities: ["Teach all subjects in Class 1–5", "Activity-based learning (NEP 2020)", "Morning assembly supervision", "Maintaining class register", "Parent-child communication"],
    interviewQ: ["How do you teach alphabet to a child who doesn't know Hindi or English at home?", "What is the importance of play in learning?"],
    where: ["D.El.Ed college placement cells", "Local WhatsApp teacher groups", "Naukri.com entry-level", "Rajasthan, Bihar, UP have large PRT pools"],
  },
  {
    role: "Non-Teaching Staff",
    category: "support",
    qualification: "Varies by role. Accountant: B.Com + Tally. Librarian: B.Lib.Sc. Support staff: 10th pass minimum.",
    ctet: "Not required",
    salaryRange: "₹8,000–₹25,000/month",
    salaryTier2: "₹6,000–₹18,000/month",
    salaryTier3: "₹5,000–₹12,000/month",
    responsibilities: ["Accountant: Fee collection, Tally, govt reports", "Librarian: Book issue, OPAC, reading programs", "Peon/Ayah: Classroom maintenance, student support", "Security: Gate management, visitor control"],
    interviewQ: ["For Accountant: Show me your Tally skills with a sample entry.", "For Security: What is your ID verification process?"],
    where: ["Local newspaper ads", "Naukri.com", "Word of mouth in community", "Employment exchange office"],
  },
];

const whereToFind = [
  { platform: "NaukriGuru.com", type: "Job Portal", best: "PGT, TGT", cost: "₹3,000–10,000/yr for posting" },
  { platform: "TeacherOn.com", type: "Teacher-specific", best: "All teaching roles", cost: "Free posting" },
  { platform: "Teachmint", type: "Ed-Tech Platform", best: "Young digital-first teachers", cost: "Free" },
  { platform: "B.Ed College Placement", type: "Campus Hire", best: "PRT, TGT (fresh)", cost: "Free" },
  { platform: "Local WhatsApp Groups", type: "Community", best: "PRT, support staff", cost: "Free" },
  { platform: "Facebook Groups", type: "Social Media", best: "All roles", cost: "Free" },
  { platform: "LinkedIn", type: "Professional Network", best: "Principal, Senior PGT", cost: "Free / Premium" },
  { platform: "Employment Exchange", type: "Govt Office", best: "Support staff", cost: "Free" },
];

const retentionStrategies = [
  "Pay on time — salary delay is #1 reason for attrition",
  "Give increments every year (₹500–2,000/mo) — announce publicly",
  "Celebrate Teacher's Day with gifts and recognition",
  "Provide free lunch or subsidized meals",
  "Create a teacher reading room / lounge",
  "Allow paid leave for CTET exam attempts",
  "Fund 1–2 teachers for B.Ed or M.Ed upgrade each year",
  "Conduct quarterly team building activities",
  "Give 'Teacher of the Month' certificate + ₹1,000 reward",
  "Allow flexible timing for teachers with young children",
];

export default function StaffPage() {
  const { lang, t } = useLang();
  const [activeRole, setActiveRole] = useState("Principal");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = staffRoles.filter((r) => activeCategory === "all" || r.category === activeCategory);
  const activeData = staffRoles.find((r) => r.role === activeRole)!;

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(212,160,23,0.1)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("Complete Staff Hiring Guide", "स्टाफ भर्ती का पूरा गाइड")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            {t("Qualifications, salary ranges, interview questions, and where to find teachers for every role — from Principal to Peon.", "प्रिंसिपल से पीऑन तक — हर भूमिका के लिए योग्यता, वेतन और साक्षात्कार प्रश्न।")}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[{ key: "all", label: t("All Roles", "सभी भूमिकाएं") }, { key: "leadership", label: t("Leadership", "नेतृत्व") }, { key: "teaching", label: t("Teaching Staff", "शिक्षण स्टाफ") }, { key: "support", label: t("Support Staff", "सहायता स्टाफ") }].map((cat) => (
            <button key={cat.key} onClick={() => setActiveCategory(cat.key)} className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${activeCategory === cat.key ? "bg-navy text-white dark:bg-gold dark:text-navy" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"}`}>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Role Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filtered.map((r) => (
            <button key={r.role} onClick={() => setActiveRole(r.role)} className={`px-4 py-2 rounded-xl text-sm transition-all ${activeRole === r.role ? "bg-gold text-navy font-semibold shadow-md" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600 hover:border-gold/40"}`}>
              {r.role}
            </button>
          ))}
        </div>

        {/* Role Detail */}
        {activeData && (
          <motion.div key={activeRole} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 overflow-hidden mb-12">
            <div className="bg-navy p-6 text-white">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h2 className="font-playfair text-2xl font-bold">{activeData.role}</h2>
                  <p className="text-white/70 text-sm mt-1 max-w-2xl">{activeData.qualification}</p>
                </div>
                <div className="text-right">
                  <div className="text-white/60 text-xs">Salary (Metro)</div>
                  <div className="font-playfair text-xl font-bold text-gold">{activeData.salaryRange}</div>
                  <div className="text-white/50 text-xs">Tier 2: {activeData.salaryTier2}</div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${activeData.ctet.includes("Mandatory") ? "bg-red-500/20 text-red-300" : "bg-white/10 text-white/70"}`}>
                  CTET: {activeData.ctet}
                </div>
              </div>
            </div>

            <div className="p-6 grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gold" />
                  {t("Responsibilities", "जिम्मेदारियां")}
                </h4>
                <ul className="space-y-2">
                  {activeData.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-3.5 h-3.5 text-forest mt-0.5 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-gold" />
                  {t("Interview Questions", "साक्षात्कार प्रश्न")}
                </h4>
                <ul className="space-y-3">
                  {activeData.interviewQ.map((q, i) => (
                    <li key={i} className="bg-cream dark:bg-navy-700 rounded-lg p-3 text-sm text-navy dark:text-white italic">&ldquo;{q}&rdquo;</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-navy dark:text-white mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-gold" />
                  {t("Where to Find", "कहाँ खोजें")}
                </h4>
                <ul className="space-y-2">
                  {activeData.where.map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Salary Comparison Table */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6">
            {t("Salary Reference Chart", "वेतन संदर्भ चार्ट")}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 overflow-hidden">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="text-left p-4 font-semibold text-sm">Role</th>
                  <th className="text-left p-4 font-semibold text-sm">Qualification</th>
                  <th className="text-left p-4 font-semibold text-sm">Metro/Tier 1</th>
                  <th className="text-left p-4 font-semibold text-sm hidden sm:table-cell">Tier 2</th>
                  <th className="text-left p-4 font-semibold text-sm hidden md:table-cell">Tier 3/Rural</th>
                </tr>
              </thead>
              <tbody>
                {staffRoles.map((r, i) => (
                  <tr key={i} className="border-t border-cream-300 dark:border-navy-600 hover:bg-cream dark:hover:bg-navy-700 transition-colors">
                    <td className="p-4 font-semibold text-navy dark:text-white text-sm">{r.role}</td>
                    <td className="p-4 text-xs text-muted-foreground max-w-xs">{r.qualification.split(".")[0]}</td>
                    <td className="p-4 text-sm font-mono text-gold">{r.salaryRange}</td>
                    <td className="p-4 text-sm font-mono text-muted-foreground hidden sm:table-cell">{r.salaryTier2}</td>
                    <td className="p-4 text-sm font-mono text-muted-foreground hidden md:table-cell">{r.salaryTier3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Where to Find */}
        <section className="mb-12">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6">
            {t("Where to Find Teachers", "शिक्षक कहाँ मिलेंगे")}
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {whereToFind.map((p, i) => (
              <div key={i} className="bg-white dark:bg-navy-800 rounded-xl border border-cream-300 dark:border-navy-600 p-4 hover:border-gold/40 transition-all">
                <div className="font-semibold text-navy dark:text-white mb-1">{p.platform}</div>
                <div className="text-xs text-gold mb-2">{p.type}</div>
                <div className="text-xs text-muted-foreground mb-2"><strong>Best for:</strong> {p.best}</div>
                <div className="text-xs text-muted-foreground">{p.cost}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ESI/PF Compliance */}
        <section className="mb-12 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-6">
          <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4">
            {t("ESI + PF Compliance for Schools", "स्कूलों के लिए ESI + PF अनुपालन")}
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-navy dark:text-white mb-3">ESI (Employee State Insurance)</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Mandatory if staff salary ≤ ₹21,000/month</li>
                <li>• Employee contributes: 0.75% of salary</li>
                <li>• Employer contributes: 3.25% of salary</li>
                <li>• Benefits: Medical, maternity, disability insurance</li>
                <li>• Register at esic.in within 15 days of hiring 10+ employees</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-navy dark:text-white mb-3">PF (Provident Fund)</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Mandatory if 20+ employees (schools: from Day 1 ideally)</li>
                <li>• Employee contributes: 12% of basic salary</li>
                <li>• Employer contributes: 12% of basic salary</li>
                <li>• Long-term retirement benefit for staff</li>
                <li>• Register at epfindia.gov.in</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Retention */}
        <section className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-6">
          <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500" />
            {t("Teacher Retention Strategies", "शिक्षक प्रतिधारण रणनीतियाँ")}
          </h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {retentionStrategies.map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                {s}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
