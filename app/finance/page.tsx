"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, IndianRupee, TrendingUp, AlertTriangle, CheckCircle, Building2, Calculator } from "lucide-react";
import { useLang } from "@/context/language-context";

interface CalcInputs {
  cityType: string;
  board: string;
  capacity: number;
  landOwnership: string;
  classes: string;
}

function calculateInvestment(inputs: CalcInputs) {
  let base = 0;
  const { cityType, board, capacity, landOwnership, classes } = inputs;

  // Base land cost (if buying)
  const landCost = landOwnership === "rent" ? 0 :
    cityType === "tier1" ? 5000000 :
    cityType === "tier2" ? 2000000 : 800000;

  // Construction cost per sq ft × area needed
  const sqftPerStudent = 25;
  const totalSqft = capacity * sqftPerStudent;
  const constructionPerSqft = cityType === "tier1" ? 2000 : cityType === "tier2" ? 1500 : 1000;
  const constructionCost = totalSqft * constructionPerSqft;

  // Furniture & equipment
  const furnitureCost = capacity * 5000;

  // Lab setup (if secondary+)
  const labCost = ["secondary", "higher"].includes(classes) ? 1500000 : 0;

  // Working capital (Year 1)
  const monthlyOps = capacity * 3000;
  const workingCapital = monthlyOps * 8;

  // Board-specific add-on
  const boardAddon = board === "ib" ? 5000000 : board === "cambridge" ? 2000000 : board === "icse" ? 1000000 : 0;

  const total = landCost + constructionCost + furnitureCost + labCost + workingCapital + boardAddon;
  const totalMax = total * 1.35;

  // Revenue estimate
  const feePerStudent = cityType === "tier1" ?
    (board === "ib" ? 150000 : board === "icse" ? 80000 : board === "cbse" ? 50000 : 30000) :
    cityType === "tier2" ?
    (board === "cbse" ? 30000 : 20000) : 15000;

  const annualRevenue = capacity * 0.7 * feePerStudent;
  const annualCost = capacity * 0.7 * 15000;
  const annualProfit = annualRevenue - annualCost;
  const breakEven = annualProfit > 0 ? Math.ceil(total / annualProfit) : 0;

  return {
    land: landCost,
    construction: constructionCost,
    furniture: furnitureCost,
    lab: labCost,
    workingCapital,
    boardAddon,
    totalMin: Math.round(total / 100000) * 100000,
    totalMax: Math.round(totalMax / 100000) * 100000,
    annualRevenue: Math.round(annualRevenue),
    feeRange: `₹${Math.round(feePerStudent * 0.8 / 1000)}K–₹${Math.round(feePerStudent * 1.2 / 1000)}K/yr`,
    breakEven,
  };
}

function fmt(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const fundingSources = [
  {
    name: "SBI Education Loan",
    limit: "₹2 Crore",
    rate: "9.25–11.25%",
    tenure: "7–10 years",
    collateral: "Property/FD/Life Insurance",
    notes: "Best rates for educational institutions. Branch Manager discretion for large amounts.",
  },
  {
    name: "PNB School Loan",
    limit: "₹1.5 Crore",
    rate: "9.5–11%",
    tenure: "5–8 years",
    collateral: "Immovable property",
    notes: "Quick processing. Preferred if PNB is lead bank of district.",
  },
  {
    name: "Bank of Baroda Education",
    limit: "₹2 Crore",
    rate: "9–11.5%",
    tenure: "7 years",
    collateral: "Land + building as security",
    notes: "Special rates for rural school projects under Priority Sector Lending.",
  },
  {
    name: "NABARD Rural School Grant",
    limit: "Varies",
    rate: "Grant (No repayment)",
    tenure: "N/A",
    collateral: "None",
    notes: "For rural schools with 50%+ EWS students. Apply through your state NABARD office.",
  },
  {
    name: "CSR Funding",
    limit: "₹10L–₹5 Cr",
    rate: "Grant (No repayment)",
    tenure: "N/A",
    collateral: "None",
    notes: "Companies with CSR budget must spend on education. Contact local corporate CSR heads.",
  },
  {
    name: "Samagra Shiksha Abhiyan",
    limit: "₹5L–₹50L infrastructure",
    rate: "Government Scheme",
    tenure: "N/A",
    collateral: "UDISE Code required",
    notes: "Get UDISE code first. Apply through District Education Office for infrastructure grants.",
  },
];

const mistakes = [
  { title: "Under-estimating Working Capital", desc: "Most founders plan well for construction but forget Year 1 ops. Schools break even in Year 3. You need 18–24 months of operating budget ready." },
  { title: "Over-investing in Land", desc: "Buying 5-acre prime land when 1 acre is sufficient. Land is illiquid. Better to spend on building quality, labs, and teacher salaries." },
  { title: "No RTE Cash Flow Planning", desc: "RTE 25% reimbursement from government comes 6–12 months late. Don't count it in Year 1 cash flow — plan without it." },
  { title: "Mixing Personal & School Funds", desc: "Using personal account for school expenses. Violates RTE Act and creates audit issues. Always use entity's dedicated bank account." },
  { title: "No Contingency Fund", desc: "Construction always costs 20–30% more than planned. Government delays cost money. Keep a 15–20% contingency buffer." },
  { title: "Counting on Admission Revenue Before Opening", desc: "Many founders count admission fees as revenue before getting affiliation. Affiliation must come first — then admissions." },
];

export default function FinancePage() {
  const { lang, t } = useLang();
  const [inputs, setInputs] = useState<CalcInputs>({
    cityType: "tier2",
    board: "cbse",
    capacity: 400,
    landOwnership: "own",
    classes: "primary",
  });

  const result = useMemo(() => calculateInvestment(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(212,160,23,0.12)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("School Investment Calculator & Finance Guide", "स्कूल निवेश कैलकुलेटर और वित्त गाइड")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            {t("Calculate your school investment, explore funding options, plan your fee structure, and avoid financial mistakes.", "अपने स्कूल निवेश की गणना करें, फंडिंग विकल्प खोजें।")}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Calculator */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Calculator className="w-6 h-6 text-gold" />
            <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white">
              {t("Investment Calculator", "निवेश कैलकुलेटर")}
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-6">
              <h3 className="font-semibold text-navy dark:text-white mb-5">{t("Your School Profile", "आपका स्कूल प्रोफाइल")}</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-navy dark:text-white block mb-1.5">City Type</label>
                  <select value={inputs.cityType} onChange={(e) => setInputs({...inputs, cityType: e.target.value})} className="w-full px-3 py-2.5 rounded-lg bg-cream dark:bg-navy-700 border border-cream-300 dark:border-navy-600 text-navy dark:text-white text-sm">
                    <option value="tier1">Tier 1 — Mumbai, Delhi, Bangalore, Chennai</option>
                    <option value="tier2">Tier 2 — Lucknow, Pune, Jaipur, Indore</option>
                    <option value="tier3">Tier 3 / Rural</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-navy dark:text-white block mb-1.5">Board</label>
                  <select value={inputs.board} onChange={(e) => setInputs({...inputs, board: e.target.value})} className="w-full px-3 py-2.5 rounded-lg bg-cream dark:bg-navy-700 border border-cream-300 dark:border-navy-600 text-navy dark:text-white text-sm">
                    <option value="cbse">CBSE</option>
                    <option value="icse">ICSE</option>
                    <option value="state">State Board</option>
                    <option value="cambridge">Cambridge IGCSE</option>
                    <option value="ib">IB (International Baccalaureate)</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-navy dark:text-white block mb-1.5">Student Capacity: {inputs.capacity}</label>
                  <input type="range" min="100" max="1500" step="50" value={inputs.capacity} onChange={(e) => setInputs({...inputs, capacity: +e.target.value})} className="w-full accent-gold" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>100</span><span>800</span><span>1500</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-navy dark:text-white block mb-1.5">Land Ownership</label>
                  <div className="flex gap-3">
                    {["own", "rent"].map((opt) => (
                      <button key={opt} onClick={() => setInputs({...inputs, landOwnership: opt})} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${inputs.landOwnership === opt ? "bg-navy dark:bg-gold text-white dark:text-navy" : "bg-cream dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"}`}>
                        {opt === "own" ? "Own Land" : "Rented / Leased"}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-navy dark:text-white block mb-1.5">Classes Planned</label>
                  <select value={inputs.classes} onChange={(e) => setInputs({...inputs, classes: e.target.value})} className="w-full px-3 py-2.5 rounded-lg bg-cream dark:bg-navy-700 border border-cream-300 dark:border-navy-600 text-navy dark:text-white text-sm">
                    <option value="primary">Primary only (Class 1–5)</option>
                    <option value="upper">Up to Class 8</option>
                    <option value="secondary">Up to Class 10</option>
                    <option value="higher">Up to Class 12</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              <div className="bg-navy rounded-2xl p-6 text-white">
                <div className="text-white/70 text-sm mb-1">Total Investment Range</div>
                <div className="font-playfair text-3xl font-bold text-gold">
                  {fmt(result.totalMin)} — {fmt(result.totalMax)}
                </div>
                <div className="text-white/50 text-xs mt-1">Min — Max estimate based on your inputs</div>
              </div>

              <div className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-5">
                <h4 className="font-semibold text-navy dark:text-white mb-4">Cost Breakdown</h4>
                <div className="space-y-3">
                  {[
                    { label: inputs.landOwnership === "rent" ? "Land Cost (rented — ₹0)" : "Land Purchase Cost", value: result.land, color: "bg-blue-400" },
                    { label: "Construction Cost", value: result.construction, color: "bg-amber-400" },
                    { label: "Furniture & Equipment", value: result.furniture, color: "bg-green-400" },
                    { label: "Labs & Library", value: result.lab, color: "bg-purple-400" },
                    { label: "Working Capital (Year 1)", value: result.workingCapital, color: "bg-rose-400" },
                    { label: "Board-specific setup", value: result.boardAddon, color: "bg-cyan-400" },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium text-navy dark:text-white">{fmt(item.value)}</span>
                      </div>
                      <div className="h-1.5 bg-cream-200 dark:bg-navy-600 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${Math.min(100, (item.value / result.totalMax) * 100)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Annual Revenue (70% occupancy)", value: fmt(result.annualRevenue) },
                  { label: "Suggested Fee Range", value: result.feeRange },
                  { label: "Break-even Year", value: result.breakEven > 0 ? `Year ${result.breakEven}` : "Year 3-4" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-navy-800 rounded-xl border border-cream-300 dark:border-navy-600 p-3 text-center">
                    <div className="font-playfair font-bold text-gold text-lg">{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Funding Sources */}
        <section className="mb-14">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6 flex items-center gap-2">
            <IndianRupee className="w-6 h-6 text-gold" />
            {t("Funding Sources for School Founders", "स्कूल संस्थापकों के लिए फंडिंग स्रोत")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fundingSources.map((source, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-navy-800 rounded-xl border border-cream-300 dark:border-navy-600 p-5 hover:border-gold/40 hover:shadow-md transition-all">
                <h4 className="font-semibold text-navy dark:text-white mb-3">{source.name}</h4>
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Max Limit</span>
                    <span className="font-medium text-gold">{source.limit}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Rate</span>
                    <span className="font-medium text-navy dark:text-white">{source.rate}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Tenure</span>
                    <span className="font-medium text-navy dark:text-white">{source.tenure}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Collateral</span>
                    <span className="font-medium text-navy dark:text-white">{source.collateral}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground border-t border-cream-300 dark:border-navy-600 pt-3">{source.notes}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Revenue Streams */}
        <section className="bg-white dark:bg-navy-800 rounded-2xl border border-cream-300 dark:border-navy-600 p-6 mb-14">
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-forest" />
            {t("Revenue Streams Beyond Tuition", "ट्यूशन से परे राजस्व स्रोत")}
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: "Transport Fee", range: "₹500–₹2,000/mo per student", share: "15–20%", tip: "Own 3–5 school buses by Year 2. High margin service." },
              { name: "Uniform & Stationery", range: "₹2,000–₹5,000/student/yr", share: "5–8%", tip: "Tie up with local vendor on commission. Easy ₹3–5L extra/year." },
              { name: "Summer Camp", range: "₹3,000–₹10,000/student", share: "2–5%", tip: "Utilizes school in vacations. Good for brand building too." },
              { name: "Coaching Classes", range: "₹2,000–₹5,000/mo", share: "5%", tip: "Evening batches for non-school students. Full utilization." },
              { name: "Event & Auditorium Hire", range: "₹15,000–₹50,000/event", share: "1–2%", tip: "Rent school hall on weekends for events, workshops." },
              { name: "Teacher Training Program", range: "₹5,000–₹15,000/teacher", share: "1–3%", tip: "Run D.El.Ed / B.Ed workshop in partnership with a university." },
            ].map((stream, i) => (
              <div key={i} className="bg-cream dark:bg-navy-700 rounded-xl p-4 border border-cream-300 dark:border-navy-600">
                <div className="flex items-start justify-between mb-2">
                  <div className="font-semibold text-navy dark:text-white text-sm">{stream.name}</div>
                  <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded-full">{stream.share} of revenue</span>
                </div>
                <div className="text-gold font-mono text-sm mb-2">{stream.range}</div>
                <p className="text-xs text-muted-foreground">{stream.tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Common Mistakes */}
        <section>
          <h2 className="font-playfair text-2xl font-bold text-navy dark:text-white mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            {t("Financial Mistakes to Avoid", "वित्तीय गलतियाँ जो बचनी चाहिए")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {mistakes.map((m, i) => (
              <div key={i} className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-2">{m.title}</h4>
                <p className="text-sm text-amber-800 dark:text-amber-300">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
