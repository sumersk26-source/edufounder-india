"use client";

import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  GraduationCap, TrendingUp, Heart, Target, Trophy,
  ArrowRight, CheckCircle, Star, BookOpen, Users,
  Building2, Scale, IndianRupee, UserCheck, AlertTriangle,
  ListChecks, HelpCircle, Download, ChevronRight,
  Award, Briefcase, Globe, Zap
} from "lucide-react";
import { useLang } from "@/context/language-context";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const stats = [
  { value: "10,000+", labelEn: "School Founders Guided", labelHi: "स्कूल संस्थापक गाइड" },
  { value: "₹2–50 Cr", labelEn: "Investment Range Covered", labelHi: "निवेश सीमा" },
  { value: "28 States", labelEn: "State-wise Guides", labelHi: "राज्यवार गाइड" },
];

const purposes = [
  {
    icon: IndianRupee,
    titleEn: "Income",
    titleHi: "आय",
    descEn: "A well-run school generates ₹30–80L annual profit from Year 3. Build sustainable income that grows every year.",
    descHi: "एक अच्छी तरह से चलाया जाने वाला स्कूल साल 3 से ₹30-80L वार्षिक लाभ देता है।",
    color: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800",
    iconColor: "text-amber-600",
  },
  {
    icon: Heart,
    titleEn: "Service",
    titleHi: "सेवा",
    descEn: "Give quality English education to children in your community. Every seat you fill is a family's dream fulfilled.",
    descHi: "अपने समुदाय के बच्चों को गुणवत्तापूर्ण शिक्षा दें।",
    color: "bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800",
    iconColor: "text-rose-600",
  },
  {
    icon: Target,
    titleEn: "Mission",
    titleHi: "मिशन",
    descEn: "Build the school you always wished existed. Shape curriculum, culture, and values that India needs.",
    descHi: "वह स्कूल बनाएं जो आप चाहते थे। पाठ्यक्रम और संस्कृति आकार दें।",
    color: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
    iconColor: "text-blue-600",
  },
  {
    icon: Trophy,
    titleEn: "Legacy",
    titleHi: "विरासत",
    descEn: "Create an institution that outlives you. A school named after your family. A legacy of thousands of students.",
    descHi: "एक ऐसी संस्था बनाएं जो आपके बाद भी जीवित रहे। हजारों छात्रों की विरासत।",
    color: "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800",
    iconColor: "text-emerald-600",
  },
];

const roadmapSteps = [
  { step: 1, titleEn: "Land & Location", titleHi: "जमीन और स्थान" },
  { step: 2, titleEn: "Legal Entity", titleHi: "कानूनी संस्था" },
  { step: 3, titleEn: "NOC & Permissions", titleHi: "NOC और अनुमति" },
  { step: 4, titleEn: "Board Selection", titleHi: "बोर्ड चयन" },
  { step: 5, titleEn: "Infrastructure", titleHi: "बुनियादी ढांचा" },
  { step: 6, titleEn: "Board Affiliation", titleHi: "बोर्ड संबद्धता" },
  { step: 7, titleEn: "Finance Planning", titleHi: "वित्त योजना" },
  { step: 8, titleEn: "Staff Hiring", titleHi: "स्टाफ भर्ती" },
  { step: 9, titleEn: "NEP 2020 Curriculum", titleHi: "NEP 2020 पाठ्यक्रम" },
  { step: 10, titleEn: "Admissions & RTE", titleHi: "प्रवेश और RTE" },
  { step: 11, titleEn: "Day-to-Day Mgmt", titleHi: "दैनिक प्रबंधन" },
  { step: 12, titleEn: "Growth & Scale", titleHi: "विकास और विस्तार" },
];

const boards = [
  { name: "CBSE", tag: "Most Popular", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300", schools: "26,000+", affiliation: "2–4 years" },
  { name: "ICSE", tag: "Premium", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300", schools: "2,900+", affiliation: "3–5 years" },
  { name: "State Board", tag: "Easiest Entry", color: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300", schools: "1,50,000+", affiliation: "1–2 years" },
  { name: "IB", tag: "Premium Global", color: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300", schools: "190+", affiliation: "3–5 years" },
  { name: "Cambridge", tag: "International", color: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300", schools: "400+", affiliation: "2–4 years" },
];

const challenges = [
  { icon: Users, titleEn: "Low admissions in Year 1", titleHi: "पहले साल कम प्रवेश" },
  { icon: UserCheck, titleEn: "Finding qualified teachers", titleHi: "योग्य शिक्षक खोजना" },
  { icon: IndianRupee, titleEn: "Fee collection problems", titleHi: "फीस वसूली की समस्याएं" },
  { icon: Building2, titleEn: "Competition from big schools", titleHi: "बड़े स्कूलों से प्रतिस्पर्धा" },
  { icon: Scale, titleEn: "Government inspections", titleHi: "सरकारी निरीक्षण" },
  { icon: AlertTriangle, titleEn: "Running out of money", titleHi: "पैसे खत्म होना" },
];

const testimonials = [
  {
    name: "Rajesh Kumar Sharma",
    school: "Founder, Sunrise Public School, Lucknow",
    text: "EduFounder India gave me the complete roadmap. From society registration to CBSE affiliation — every step was clear. My school now has 400 students in 3 years.",
    textHi: "EduFounder India ने मुझे पूरा रोडमैप दिया। सोसायटी पंजीकरण से CBSE संबद्धता तक — हर कदम स्पष्ट था।",
    rating: 5,
    avatar: "RS",
  },
  {
    name: "Priya Menon",
    school: "Principal & Founder, Green Valley Academy, Pune",
    text: "The investment calculator saved me from a big mistake. I was planning to overspend on land. The finance guide helped me plan a ₹1.2 Cr budget for a 500-student school.",
    textHi: "निवेश कैलकुलेटर ने मुझे एक बड़ी गलती से बचाया। वित्त गाइड ने 500 छात्रों के स्कूल के लिए ₹1.2 Cr बजट बनाने में मदद की।",
    rating: 5,
    avatar: "PM",
  },
  {
    name: "Mohammed Asif Khan",
    school: "Trustee, Al-Falah English School, Hyderabad",
    text: "The legal guide on Trust registration and 12A/80G was a lifesaver. I saved ₹50,000 in consultant fees. My school runs with complete RTE compliance.",
    textHi: "ट्रस्ट पंजीकरण और 12A/80G पर कानूनी गाइड जीवन रक्षक था। मैंने ₹50,000 सलाहकार शुल्क बचाया।",
    rating: 5,
    avatar: "AK",
  },
];

const pages = [
  { href: "/roadmap", icon: BookOpen, titleEn: "A–Z Roadmap", titleHi: "A-Z रोडमैप", descEn: "12-step complete guide", descHi: "12-चरण पूर्ण गाइड", color: "bg-blue-500" },
  { href: "/boards", icon: Award, titleEn: "Board Guide", titleHi: "बोर्ड गाइड", descEn: "CBSE, ICSE, IB & more", descHi: "CBSE, ICSE, IB और अधिक", color: "bg-purple-500" },
  { href: "/legal", icon: Scale, titleEn: "Legal Setup", titleHi: "कानूनी सेटअप", descEn: "Society, Trust, NOC", descHi: "सोसायटी, ट्रस्ट, NOC", color: "bg-emerald-500" },
  { href: "/finance", icon: IndianRupee, titleEn: "Finance", titleHi: "वित्त", descEn: "Calculator & funding", descHi: "कैलकुलेटर और फंडिंग", color: "bg-amber-500" },
  { href: "/staff", icon: Users, titleEn: "Staff Hiring", titleHi: "स्टाफ भर्ती", descEn: "Teachers & salaries", descHi: "शिक्षक और वेतन", color: "bg-rose-500" },
  { href: "/checklist", icon: ListChecks, titleEn: "Checklist", titleHi: "चेकलिस्ट", descEn: "30-point launch guide", descHi: "30 अंक लॉन्च गाइड", color: "bg-cyan-500" },
  { href: "/faq", icon: HelpCircle, titleEn: "FAQ", titleHi: "सवाल-जवाब", descEn: "30 common questions", descHi: "30 सामान्य प्रश्न", color: "bg-indigo-500" },
  { href: "/downloads", icon: Download, titleEn: "Downloads", titleHi: "डाउनलोड", descEn: "Free templates", descHi: "मुफ्त टेम्पलेट", color: "bg-teal-500" },
];

export default function HomePage() {
  const { lang, t } = useLang();
  const [email, setEmail] = useState("");

  return (
    <div className="bg-cream dark:bg-navy-900">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(212,160,23,0.15)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(26,107,69,0.1)_0%,transparent_60%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/30 text-gold text-sm font-medium mb-6"
              >
                <Zap className="w-3.5 h-3.5" />
                {t("India's #1 School Founding Guide", "भारत का #1 स्कूल संस्थापना गाइड")}
              </motion.div>
              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                {t("Open Your Dream", "अपना सपना")}
                <br />
                <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 bg-clip-text text-transparent">
                  {t("English Medium", "अंग्रेजी माध्यम")}
                </span>
                <br />
                {t("School in India", "स्कूल खोलें")}
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl">
                {t(
                  "Complete A-to-Z guide — from land & legal to board affiliation, staffing & beyond. Join 10,000+ school founders who launched with EduFounder India.",
                  "जमीन और कानूनी से बोर्ड संबद्धता, स्टाफिंग और उससे आगे — संपूर्ण A-to-Z गाइड।"
                )}
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/roadmap" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold text-base shadow-lg shadow-gold/25 hover:shadow-xl transition-all hover:-translate-y-0.5">
                  {t("Start Your Roadmap", "रोडमैप शुरू करें")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/finance" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/20 transition-all hover:-translate-y-0.5">
                  {t("Calculate Investment", "निवेश कैलकुलेट करें")}
                  <IndianRupee className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex flex-wrap gap-8">
                {stats.map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }}>
                    <div className="font-playfair text-2xl font-bold text-gold">{stat.value}</div>
                    <div className="text-white/60 text-xs mt-0.5">{lang === "hi" ? stat.labelHi : stat.labelEn}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="hidden lg:block">
              <div className="relative w-full h-[480px] rounded-3xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
                <div className="text-center relative z-10">
                  <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="w-28 h-28 rounded-3xl bg-gold/20 border border-gold/30 flex items-center justify-center mx-auto mb-6">
                    <GraduationCap className="w-14 h-14 text-gold" />
                  </motion.div>
                  <div className="font-playfair text-3xl font-bold text-white mb-2">{t("Your School", "आपका स्कूल")}</div>
                  <div className="text-gold text-xl">{t("Your Legacy", "आपकी विरासत")}</div>
                </div>
                <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-8 left-6 bg-white dark:bg-navy-600 rounded-xl p-3 shadow-xl border border-gold/20">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center"><CheckCircle className="w-4 h-4 text-green-600" /></div>
                    <div>
                      <div className="text-xs font-semibold text-navy dark:text-white">CBSE Affiliated</div>
                      <div className="text-xs text-gray-400">Step 6 Complete</div>
                    </div>
                  </div>
                </motion.div>
                <motion.div animate={{ x: [0, -5, 0] }} transition={{ duration: 3.5, repeat: Infinity }} className="absolute bottom-12 right-6 bg-white dark:bg-navy-600 rounded-xl p-3 shadow-xl border border-gold/20">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-amber-600" /></div>
                    <div>
                      <div className="text-xs font-semibold text-navy dark:text-white">₹1.8 Cr Invested</div>
                      <div className="text-xs text-gray-400">Break-even: Yr 3</div>
                    </div>
                  </div>
                </motion.div>
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute bottom-24 left-4 bg-white dark:bg-navy-600 rounded-xl p-3 shadow-xl border border-gold/20">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center"><Users className="w-4 h-4 text-blue-600" /></div>
                    <div>
                      <div className="text-xs font-semibold text-navy dark:text-white">420 Students</div>
                      <div className="text-xs text-gray-400">Year 3 Enrollment</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs">Scroll to explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* PURPOSE */}
      <section className="section-padding bg-white dark:bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4 border border-gold/20">
                {t("Why Open a School?", "स्कूल क्यों खोलें?")}
              </div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy dark:text-white mb-4">
                {t("4 Reasons Entrepreneurs Choose Education", "4 कारण क्यों उद्यमी शिक्षा चुनते हैं")}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("Opening a school generates income, creates impact, fulfills a mission, and builds a legacy — all at once.", "स्कूल खोलना आय, प्रभाव, मिशन और विरासत — सब एक साथ बनाता है।")}
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {purposes.map((p, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} className={`rounded-2xl border p-6 ${p.color} transition-all`}>
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-navy-700 flex items-center justify-center mb-4 shadow-sm">
                    <p.icon className={`w-6 h-6 ${p.iconColor}`} />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-navy dark:text-white mb-2">{lang === "hi" ? p.titleHi : p.titleEn}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{lang === "hi" ? p.descHi : p.descEn}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ROADMAP PREVIEW */}
      <section className="section-padding bg-cream dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy dark:text-white mb-4">
                {t("12 Steps from Dream to Launch", "सपने से लॉन्च तक 12 कदम")}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("Follow our battle-tested roadmap. Each step has checklists, documents, and common mistakes to avoid.", "हमारे परीक्षित रोडमैप का पालन करें। प्रत्येक चरण में चेकलिस्ट, दस्तावेज़ और सामान्य गलतियाँ हैं।")}
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
              {roadmapSteps.map((step, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.02 }} className="bg-white dark:bg-navy-700 rounded-xl p-4 border border-cream-300 dark:border-navy-600 hover:border-gold/50 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <span className="text-gold font-bold text-sm">{step.step}</span>
                    </div>
                    <div className="font-semibold text-navy dark:text-white text-sm">{lang === "hi" ? step.titleHi : step.titleEn}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeUp} className="text-center">
              <Link href="/roadmap" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-navy dark:bg-gold hover:bg-navy-400 dark:hover:bg-gold-400 text-white dark:text-navy font-semibold shadow-lg transition-all hover:-translate-y-0.5">
                {t("View Complete Roadmap", "पूरा रोडमैप देखें")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* BOARD TEASER */}
      <section className="section-padding bg-white dark:bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy dark:text-white mb-4">
                {t("Which Board Should You Choose?", "आप कौन सा बोर्ड चुनें?")}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("CBSE, ICSE, State Board, IB or Cambridge — each has different requirements, costs, and target markets.", "CBSE, ICSE, State Board, IB या Cambridge — प्रत्येक की अलग आवश्यकताएं और लागत हैं।")}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="overflow-x-auto">
              <table className="w-full bg-cream dark:bg-navy-900 rounded-2xl overflow-hidden border border-cream-300 dark:border-navy-600">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="text-left p-4 font-semibold text-sm">Board</th>
                    <th className="text-left p-4 font-semibold text-sm hidden sm:table-cell">Type</th>
                    <th className="text-left p-4 font-semibold text-sm">Schools in India</th>
                    <th className="text-left p-4 font-semibold text-sm hidden md:table-cell">Affiliation Time</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {boards.map((board, i) => (
                    <tr key={i} className="border-t border-cream-300 dark:border-navy-600 hover:bg-gold/5 transition-colors">
                      <td className="p-4 font-playfair font-bold text-navy dark:text-white text-lg">{board.name}</td>
                      <td className="p-4 hidden sm:table-cell"><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${board.color}`}>{board.tag}</span></td>
                      <td className="p-4 text-muted-foreground font-mono text-sm">{board.schools}</td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">{board.affiliation}</td>
                      <td className="p-4"><Link href="/boards" className="text-gold text-sm font-medium hover:underline flex items-center gap-1">{t("Details", "विवरण")} <ChevronRight className="w-4 h-4" /></Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
            <motion.div variants={fadeUp} className="text-center mt-8">
              <Link href="/boards" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-navy dark:border-gold text-navy dark:text-gold hover:bg-navy hover:text-white dark:hover:bg-gold dark:hover:text-navy font-semibold transition-all">
                {t("Full Board Comparison", "पूर्ण बोर्ड तुलना")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* CHALLENGES */}
      <section className="section-padding bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-4">
                {t("Common Fears — Answered", "सामान्य डर — जवाब दिए गए")}
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                {t("Every school founder faces these 12 challenges. We've compiled real solutions from founders who overcame them.", "हर स्कूल संस्थापक इन 12 चुनौतियों का सामना करता है।")}
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {challenges.map((c, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.02 }} className="bg-white/10 border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:border-gold/40 hover:bg-white/15 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/30 transition-colors">
                    <c.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{lang === "hi" ? c.titleHi : c.titleEn}</div>
                    <div className="text-gold/70 text-xs mt-0.5">{t("5 solutions inside →", "अंदर 5 समाधान →")}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeUp} className="text-center">
              <Link href="/challenges" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold transition-all hover:-translate-y-0.5 shadow-lg">
                {t("Read All 12 Solutions", "सभी 12 समाधान पढ़ें")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-cream dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy dark:text-white mb-4">
                {t("School Founders Trust Us", "स्कूल संस्थापक हम पर भरोसा करते हैं")}
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((item, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} className="bg-white dark:bg-navy-700 rounded-2xl p-6 border border-cream-300 dark:border-navy-600 shadow-sm hover:shadow-md transition-all">
                  <div className="flex gap-1 mb-4">{Array.from({ length: item.rating }).map((_, j) => <Star key={j} className="w-4 h-4 text-gold fill-gold" />)}</div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5 italic">&ldquo;{lang === "hi" ? item.textHi : item.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">{item.avatar}</div>
                    <div>
                      <div className="font-semibold text-navy dark:text-white text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.school}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ALL PAGES */}
      <section className="section-padding bg-white dark:bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-navy dark:text-white mb-4">
                {t("Everything You Need to Launch", "लॉन्च के लिए सब कुछ")}
              </h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {pages.map((page, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <Link href={page.href} className="group block bg-cream dark:bg-navy-700 rounded-xl p-5 border border-cream-300 dark:border-navy-600 hover:border-gold/50 hover:shadow-md transition-all">
                    <div className={`w-10 h-10 rounded-lg ${page.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <page.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="font-semibold text-navy dark:text-white mb-1 font-playfair">{lang === "hi" ? page.titleHi : page.titleEn}</div>
                    <div className="text-xs text-muted-foreground">{lang === "hi" ? page.descHi : page.descEn}</div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-navy via-navy-400 to-navy-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,160,23,0.15)_0%,transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <motion.div variants={fadeUp}>
              <GraduationCap className="w-12 h-12 text-gold mx-auto mb-6" />
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-4">
                {t("Ready to Build Your School?", "अपना स्कूल बनाने के लिए तैयार हैं?")}
              </h2>
              <p className="text-white/70 mb-8">
                {t("Get free updates — new state guides, legal changes, funding alerts delivered to your inbox.", "मुफ्त अपडेट पाएं — नए राज्य गाइड, कानूनी बदलाव, फंडिंग अलर्ट।")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("Enter your email", "ईमेल दर्ज करें")}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                />
                <button className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold transition-all hover:-translate-y-0.5">
                  {t("Subscribe Free", "मुफ्त सदस्यता")}
                </button>
              </div>
              <p className="text-white/40 text-xs mt-3">{t("No spam. Unsubscribe anytime.", "कोई स्पैम नहीं।")}</p>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
