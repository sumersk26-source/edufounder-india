"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Search, ChevronDown, MessageCircle } from "lucide-react";
import { useLang } from "@/context/language-context";

const faqData = [
  {
    category: "Getting Started",
    categoryHi: "शुरुआत करना",
    faqs: [
      {
        q: "How much does it cost to open a CBSE school in India?",
        qHi: "भारत में CBSE स्कूल खोलने में कितना खर्च होता है?",
        a: "The total investment depends on city type, land ownership, and class range. Rough estimates: Tier 1 city (own land): ₹3–8 Cr. Tier 2 city (own land): ₹1.5–4 Cr. Tier 3 / Rural (own land): ₹50L–₹2 Cr. If you rent land, subtract ₹50L–₹3 Cr from the above. Key cost heads: land (if buying), construction, furniture, labs, and working capital for Year 1–2.",
        aHi: "कुल निवेश शहर के प्रकार, जमीन स्वामित्व और कक्षा श्रेणी पर निर्भर करता है।",
      },
      {
        q: "How many years does it take to open a CBSE school?",
        qHi: "CBSE स्कूल खोलने में कितने साल लगते हैं?",
        a: "From idea to first day of classes, plan for 2–4 years. Breakdown: Entity registration (2–4 months) → Land finalization (3–6 months) → State NOC (3–8 months) → Construction (6–18 months) → Board affiliation application and inspection (6–18 months) → First admission cycle. Parallel activities speed this up — many founders start construction while NOC is in process (risky but common).",
        aHi: "विचार से पहले दिन की कक्षाओं तक, 2-4 साल की योजना बनाएं।",
      },
      {
        q: "Is a school a profitable business in India?",
        qHi: "क्या भारत में स्कूल एक लाभदायक व्यवसाय है?",
        a: "Yes — a well-run school with 300+ students generates ₹30–80L annual profit from Year 3 onwards. Key factors: good location, correct fee pricing, cost control, strong board exam results. However, schools are NOT profit-maximizing businesses legally — they must run as non-profit entities (Society/Trust). Profits are re-invested into the school or drawn as salary by management.",
        aHi: "हां — 300+ छात्रों वाला अच्छी तरह से चलाया जाने वाला स्कूल साल 3 से ₹30-80L वार्षिक लाभ देता है।",
      },
      {
        q: "Can I run a school on rented land?",
        qHi: "क्या मैं किराए की जमीन पर स्कूल चला सकता हूं?",
        a: "Yes, but with conditions. CBSE requires minimum 30-year lease for affiliation. The land must have clear educational-use permission from local authority. Own land is always preferred because: (1) no monthly lease cost eating into profits, (2) security for education loans, (3) board gives preference. Rented land is acceptable for State Board and initial years, but plan to own eventually.",
        aHi: "हां, लेकिन शर्तों के साथ। CBSE को संबद्धता के लिए न्यूनतम 30 साल के पट्टे की आवश्यकता है।",
      },
      {
        q: "Which is the easiest board to affiliate with?",
        qHi: "संबद्धता के लिए सबसे आसान बोर्ड कौन सा है?",
        a: "State Board is the easiest — affiliation in 1–2 years with minimal investment. CBSE is next — clear process on cbseaff.nic.in, 2–4 years. IB and Cambridge are most complex, expensive, and take 3–5 years. If you're a first-time school founder, start with State Board or CBSE Primary section.",
        aHi: "State Board सबसे आसान है — न्यूनतम निवेश के साथ 1-2 साल में संबद्धता।",
      },
    ],
  },
  {
    category: "Legal & Registration",
    categoryHi: "कानूनी और पंजीकरण",
    faqs: [
      {
        q: "Society or Trust — which is better for opening a school?",
        qHi: "सोसायटी या ट्रस्ट — स्कूल खोलने के लिए कौन बेहतर है?",
        a: "Both work. Society is more popular in North India (UP, Delhi, Haryana, MP) and for CBSE schools. Trust is preferred in West India (Maharashtra, Gujarat) and South India. Key difference: Society needs 7+ members; Trust needs only 2 trustees. Society has democratic governance (annual elections); Trust is more founder-controlled. CBSE accepts both equally.",
        aHi: "दोनों काम करते हैं। उत्तर भारत में सोसायटी अधिक लोकप्रिय है; पश्चिम और दक्षिण में ट्रस्ट।",
      },
      {
        q: "Is 12A registration mandatory for school affiliation?",
        qHi: "क्या 12A पंजीकरण स्कूल संबद्धता के लिए अनिवार्य है?",
        a: "CBSE requires 12A registration certificate as part of the affiliation documentation. Without 12A, the school entity will pay income tax on all surplus income — which for a school can be significant. 12A also enables eligibility for government grants and CSR funding. Apply within 3 months of entity registration on the income tax portal.",
        aHi: "CBSE को संबद्धता दस्तावेज़ के रूप में 12A पंजीकरण प्रमाणपत्र की आवश्यकता है।",
      },
      {
        q: "What is UDISE code and when do I need it?",
        qHi: "UDISE कोड क्या है और मुझे इसकी कब जरूरत है?",
        a: "UDISE (Unified District Information System for Education) code is an 11-digit unique identifier for every school in India. You need it for: (1) Government recognition and grants, (2) Samagra Shiksha funding, (3) RTE compliance reporting, (4) Staff salary through government channels (in some states). Apply at udiseplus.gov.in after getting state NOC. Update data annually in October–November.",
        aHi: "UDISE एक 11-अंकीय अद्वितीय पहचानकर्ता है। सरकारी अनुदान, RTE रिपोर्टिंग के लिए आवश्यक।",
      },
      {
        q: "What is the RTE 25% quota and how does reimbursement work?",
        qHi: "RTE 25% कोटा क्या है और प्रतिपूर्ति कैसे काम करती है?",
        a: "Under RTE Act Section 12(1)(c), every private unaided school must give 25% seats in entry-level class (like Class 1) to EWS/disadvantaged children. The state government reimburses per-student cost to the school — rates vary: ₹400–₹1,500 per student per month depending on state. Key issues: (1) Reimbursement comes 6–18 months late, (2) Some states pay only partial amount, (3) Documentation must be perfect. Always plan cash flow WITHOUT counting RTE reimbursement.",
        aHi: "RTE अधिनियम धारा 12(1)(c) के तहत, हर स्कूल को प्रवेश स्तर की कक्षा में EWS बच्चों के लिए 25% सीटें देनी होंगी।",
      },
      {
        q: "Can I charge development fee or capitation fee?",
        qHi: "क्या मैं विकास शुल्क या कैपिटेशन शुल्क ले सकता हूं?",
        a: "Capitation fee (payment for admission) is completely prohibited under RTE Act. Development fee is allowed in most states but must be approved by the state Fee Regulation Committee or School Fee Committee. Charging unauthorized fees invites penalties, parent complaints, and RTE compliance issues. Always get fee structure approved by your state's fee regulation authority.",
        aHi: "कैपिटेशन शुल्क RTE अधिनियम के तहत पूरी तरह प्रतिबंधित है।",
      },
      {
        q: "What happens if my school fails the CBSE inspection?",
        qHi: "अगर मेरा स्कूल CBSE निरीक्षण में विफल होता है तो क्या होगा?",
        a: "CBSE sends a list of deficiencies. You get 3–6 months to rectify all issues and re-apply. Common failure reasons: teacher qualification mismatch, incomplete construction, missing documents, inadequate library/labs. Don't panic — 90% of deficiency cases are resolved. Contact your CBSE Regional Office for guidance. Attend CBSE orientation programs for school founders.",
        aHi: "CBSE कमियों की सूची भेजता है। आपको सभी मुद्दों को सुधारने और फिर से आवेदन करने के लिए 3-6 महीने मिलते हैं।",
      },
    ],
  },
  {
    category: "Board & Affiliation",
    categoryHi: "बोर्ड और संबद्धता",
    faqs: [
      {
        q: "What are CBSE affiliation fees?",
        qHi: "CBSE संबद्धता शुल्क क्या हैं?",
        a: "CBSE affiliation fees (2024): Primary (Class 1–5): ₹5,000. Upper Primary (Class 6–8): ₹15,000. Secondary (Class 9–10): ₹1,05,000. Senior Secondary (Class 11–12): ₹1,50,000. Annual maintenance fee: ₹5,000–₹10,000. These are payable by DD in favour of 'Secretary, CBSE, New Delhi'. Fees change periodically — always check cbseaff.nic.in for current rates.",
        aHi: "CBSE संबद्धता शुल्क: प्राथमिक: ₹5,000। उच्च प्राथमिक: ₹15,000। माध्यमिक: ₹1,05,000। वरिष्ठ माध्यमिक: ₹1,50,000।",
      },
      {
        q: "Can I get CBSE affiliation before completing construction?",
        qHi: "क्या मैं निर्माण पूरा होने से पहले CBSE संबद्धता पा सकता हूं?",
        a: "No. CBSE sends an inspection team that physically verifies the building, labs, library, and infrastructure. Application without complete construction will result in rejection. Some founders get provisional NOC from state before construction — that's acceptable. But CBSE application must come only after construction completion and state NOC.",
        aHi: "नहीं। CBSE एक निरीक्षण दल भेजता है जो भवन, प्रयोगशालाओं, पुस्तकालय और बुनियादी ढांचे को भौतिक रूप से सत्यापित करता है।",
      },
      {
        q: "Can a CBSE school switch to IB later?",
        qHi: "क्या एक CBSE स्कूल बाद में IB में स्विच कर सकता है?",
        a: "Yes, but it's a major undertaking. You'd need to apply to IBO separately, get trained as an IB World School, hire IB-trained staff, and implement IB curriculum. Many schools run dual-track: CBSE stream + IB Diploma Programme (DP) for Class 11–12. This is common in premium urban schools. Budget ₹2–5 Cr extra for adding IB to a running CBSE school.",
        aHi: "हां, लेकिन यह एक बड़ा कार्य है। कई स्कूल दोहरी ट्रैक चलाते हैं: CBSE + IB डिप्लोमा।",
      },
      {
        q: "Does CBSE affiliation need to be renewed?",
        qHi: "क्या CBSE संबद्धता को नवीनीकृत करना होता है?",
        a: "CBSE grants provisional affiliation initially. After 3–5 years, schools apply for regular (permanent) affiliation. This also requires an inspection. Regular affiliation is renewed every 10 years. Annual compliance reports must be submitted. CBSE can suspend or delist schools for serious non-compliance — maintain standards throughout.",
        aHi: "CBSE शुरू में अनंतिम संबद्धता देता है। 3-5 साल बाद, स्कूल नियमित संबद्धता के लिए आवेदन करते हैं।",
      },
      {
        q: "How do I get affiliated for Class 11–12 (Senior Secondary)?",
        qHi: "Class 11-12 के लिए संबद्धता कैसे प्राप्त करें?",
        a: "You must have CBSE Secondary affiliation (Class 9–10) for at least 3 years before applying for Senior Secondary. Requirements: separate science lab per stream (Physics, Chemistry, Biology), computer lab with internet, qualified PGT teachers for each subject, library with 3,000+ books. Apply on cbseaff.nic.in — separate inspection is done.",
        aHi: "वरिष्ठ माध्यमिक के लिए आवेदन करने से पहले आपके पास कम से कम 3 साल के लिए CBSE माध्यमिक संबद्धता होनी चाहिए।",
      },
      {
        q: "What is the difference between CBSE and State Board curriculum?",
        qHi: "CBSE और State Board पाठ्यक्रम में क्या अंतर है?",
        a: "CBSE: NCERT textbooks, national syllabus, more analytical and conceptual, competitive exam aligned (JEE/NEET/UPSC use NCERT). State Board: state-specific textbooks, more regional language content, often easier syllabus, lower pressure. CBSE students fare better in national competitive exams. State Board has more flexibility for regional culture integration. Most metro parents prefer CBSE; rural areas often default to State Board.",
        aHi: "CBSE: NCERT पाठ्यपुस्तकें, राष्ट्रीय पाठ्यक्रम। State Board: राज्य-विशिष्ट पाठ्यपुस्तकें, अधिक क्षेत्रीय सामग्री।",
      },
    ],
  },
  {
    category: "Finance & Investment",
    categoryHi: "वित्त और निवेश",
    faqs: [
      {
        q: "Can I take a bank loan to open a school?",
        qHi: "क्या मैं स्कूल खोलने के लिए बैंक ऋण ले सकता हूं?",
        a: "Yes. SBI, PNB, and Bank of Baroda offer education project loans up to ₹2 Crore for school infrastructure. Interest rate: 9–11.5%. Tenure: 7–10 years. Collateral: land + building. You need to submit a Detailed Project Report (DPR), entity registration documents, NOC, and affiliation letter (if available). Approach your nearest bank branch with a prepared DPR.",
        aHi: "हां। SBI, PNB, और Bank of Baroda स्कूल बुनियादी ढांचे के लिए ₹2 करोड़ तक शिक्षा परियोजना ऋण प्रदान करते हैं।",
      },
      {
        q: "How much fee can I charge per student?",
        qHi: "मैं प्रति छात्र कितना शुल्क ले सकता हूं?",
        a: "Fee ranges vary widely by location and board: Tier 1 CBSE: ₹40,000–₹1,20,000/year. Tier 2 CBSE: ₹20,000–₹50,000/year. Tier 3/Rural: ₹8,000–₹25,000/year. ICSE: 20–30% higher than CBSE in same city. IB: ₹1.5–₹15L/year. Most states have Fee Regulation Acts that cap annual fee increases at 8–15% per year. Check your state's fee regulation rules before setting fees.",
        aHi: "शुल्क स्थान और बोर्ड के अनुसार व्यापक रूप से भिन्न होते हैं: टियर 1 CBSE: ₹40,000–₹1,20,000/वर्ष।",
      },
      {
        q: "When does a school start making profit?",
        qHi: "स्कूल कब लाभ कमाना शुरू करता है?",
        a: "Most schools reach operational break-even (revenue > monthly expenses) by Year 2 with 200+ students. Full investment recovery (capex break-even) typically takes 5–8 years. Year 1: typically runs at loss (50–100 students). Year 2: near break-even (150–200 students). Year 3: positive cash flow starts (250+ students). Year 5–8: full investment recovery. Plan your finances accordingly.",
        aHi: "अधिकांश स्कूल 200+ छात्रों के साथ साल 2 तक परिचालन ब्रेक-इवन तक पहुंचते हैं।",
      },
      {
        q: "Is CSR funding available for schools?",
        qHi: "क्या स्कूलों के लिए CSR फंडिंग उपलब्ध है?",
        a: "Yes. Companies with net profit > ₹5 crore or turnover > ₹1,000 crore must spend 2% of profit on CSR. Education is a permitted CSR activity. How to get it: Have 80G registration (mandatory for tax benefit to donor), create a compelling school project proposal, approach CSR heads of local companies, banks, and PSUs. SIDBI, Tata Trusts, Infosys Foundation actively fund quality education projects.",
        aHi: "हां। ₹5 करोड़ से अधिक शुद्ध लाभ वाली कंपनियों को CSR पर खर्च करना होगा। शिक्षा एक अनुमत CSR गतिविधि है।",
      },
      {
        q: "What is Samagra Shiksha and can my school benefit?",
        qHi: "समग्र शिक्षा क्या है और क्या मेरा स्कूल लाभ उठा सकता है?",
        a: "Samagra Shiksha Abhiyan (SSA) is India's flagship school education scheme covering RTE implementation, quality improvement, and infrastructure grants. Private schools with UDISE code and RTE compliance can receive: infrastructure grants for library, lab, and toilet construction. Sports kits, books, and digital equipment. Teacher training programs. Apply through your District Education Office with UDISE code.",
        aHi: "समग्र शिक्षा अभियान भारत की प्रमुख स्कूल शिक्षा योजना है। UDISE कोड वाले स्कूल अनुदान प्राप्त कर सकते हैं।",
      },
    ],
  },
  {
    category: "Staff & Teachers",
    categoryHi: "स्टाफ और शिक्षक",
    faqs: [
      {
        q: "Is CTET mandatory for all school teachers?",
        qHi: "क्या सभी स्कूल शिक्षकों के लिए CTET अनिवार्य है?",
        a: "CTET is mandatory for: TGT (Class 6–10) — CTET Paper 2. PRT (Class 1–5) — CTET Paper 1. Not required for PGT (Class 11–12) or Principal. The NCTE regulations made CTET mandatory from 2011. However, enforcement varies by state. CBSE strictly checks CTET during affiliation inspection. Some states have their own equivalent test (STET) which is accepted instead of CTET.",
        aHi: "CTET अनिवार्य है: TGT के लिए — CTET Paper 2, PRT के लिए — CTET Paper 1।",
      },
      {
        q: "What qualifications does a school Principal need?",
        qHi: "स्कूल प्रिंसिपल के लिए क्या योग्यता चाहिए?",
        a: "For CBSE schools: Postgraduate degree + B.Ed (preferred) or M.Ed. Minimum 5 years of teaching experience. 2 years as Vice Principal or Head of Department preferred. For Senior Secondary schools: additional qualifications may be required. Some states mandate completion of NISHTHA teacher training or school leadership programs. Always check CBSE Affiliation Bye-Laws for current requirements.",
        aHi: "CBSE स्कूलों के लिए: स्नातकोत्तर + B.Ed। न्यूनतम 5 साल का शिक्षण अनुभव।",
      },
      {
        q: "How do I find teachers in a small town?",
        qHi: "छोटे शहर में शिक्षक कैसे खोजें?",
        a: "Best sources for Tier 3 cities and rural areas: (1) Local B.Ed and D.El.Ed college placement cells — fresh graduates, affordable salary. (2) District Employment Exchange — government database of job seekers. (3) Local Facebook groups (search 'Teacher Jobs [City Name]'). (4) Village panchayat networks — many qualified people prefer local jobs. (5) NaukriGuru.com allows hyperlocal job posting. (6) WhatsApp groups of local teachers' associations.",
        aHi: "टियर 3 शहरों के लिए सर्वोत्तम स्रोत: स्थानीय B.Ed कॉलेज प्लेसमेंट सेल, जिला रोजगार एक्सचेंज, स्थानीय Facebook समूह।",
      },
      {
        q: "What are ESI and PF rules for school staff?",
        qHi: "स्कूल स्टाफ के लिए ESI और PF नियम क्या हैं?",
        a: "ESI: Mandatory for employees earning ≤ ₹21,000/month. Employee pays 0.75%, employer pays 3.25% of gross salary. Register at esic.in within 15 days of reaching 10+ employees. PF: Mandatory for organizations with 20+ employees (many schools register from Day 1 voluntarily). Employee + employer each contribute 12% of basic salary. Register at epfindia.gov.in. Failure to comply invites penalties of 2–5% of dues per month.",
        aHi: "ESI: ₹21,000 तक वेतन पाने वाले कर्मचारियों के लिए अनिवार्य। PF: 20+ कर्मचारियों वाले संगठनों के लिए अनिवार्य।",
      },
    ],
  },
  {
    category: "Operations & Management",
    categoryHi: "संचालन और प्रबंधन",
    faqs: [
      {
        q: "What is SMC (School Management Committee) and is it mandatory?",
        qHi: "SMC (स्कूल प्रबंधन समिति) क्या है और क्या यह अनिवार्य है?",
        a: "SMC is mandatory under RTE Act 2009 for all private schools receiving government grants or having RTE 25% quota students. Composition: 75% parents of enrolled students, 25% local elected representatives + school staff. Functions: monitor school operations, prepare school development plan, supervise mid-day meal, inspect building condition. Monthly meetings are mandatory. Minutes must be recorded and maintained. DEO checks SMC records during inspection.",
        aHi: "SMC RTE अधिनियम 2009 के तहत अनिवार्य है। 75% माता-पिता, 25% स्थानीय प्रतिनिधि।",
      },
      {
        q: "What software should I use to manage my school?",
        qHi: "मेरे स्कूल को प्रबंधित करने के लिए मुझे कौन सा सॉफ्टवेयर उपयोग करना चाहिए?",
        a: "Popular school ERP options in India: SchoolBell, MySchool ERP, SchoolMint, Tally for accounting. Features to look for: attendance management, fee collection with payment gateway, report card generation, library management, parent communication portal, staff payroll. Cost: ₹10,000–₹50,000/year depending on features and student count. Start with basic software and upgrade as school grows.",
        aHi: "लोकप्रिय School ERP: SchoolBell, MySchool ERP, SchoolMint। उपस्थिति, शुल्क संग्रह, रिपोर्ट कार्ड।",
      },
      {
        q: "How should I market my new school?",
        qHi: "मैं अपने नए स्कूल की मार्केटिंग कैसे करूं?",
        a: "Most cost-effective marketing: (1) WhatsApp status + groups in target neighborhoods — free and high conversion. (2) Facebook page with parent testimonials and student activities. (3) Banners at key road junctions in your 3 km catchment area. (4) Partner with pre-school/playgroup centers — they feed Class 1 admissions. (5) Open House / School Visit Day — most powerful conversion tool. (6) Newspaper inserts in local Hindi newspaper. (7) School auto-rickshaw with banner — mobile advertising for ₹500/month.",
        aHi: "सबसे प्रभावी मार्केटिंग: WhatsApp स्टेटस, Facebook पेज, लक्ष्य क्षेत्र में बैनर, ओपन हाउस।",
      },
      {
        q: "When should I expand to higher classes?",
        qHi: "मुझे उच्च कक्षाओं में कब विस्तार करना चाहिए?",
        a: "Timing for class expansion: Open Class 6–8 in Year 2 (if you started with 1–5). Wait for enrollment stability (150+ students) before expanding. Open Class 9–10 only in Year 4–5 when you have strong PGT faculty and a track record. Class 11–12 in Year 6–7. Never rush expansion — each level needs new teachers, labs, and CBSE re-inspection. Bad board results from rushing hurt admissions for 2–3 years.",
        aHi: "कक्षा विस्तार का समय: साल 2 में Class 6-8 (यदि 1-5 से शुरू किया)। Class 9-10 केवल साल 4-5 में।",
      },
    ],
  },
];

export default function FAQPage() {
  const { lang, t } = useLang();
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    return faqData.map((cat) => ({
      ...cat,
      faqs: cat.faqs.filter((faq) => {
        const q = lang === "hi" ? faq.qHi : faq.q;
        const a = lang === "hi" ? faq.aHi : faq.a;
        const matchesSearch = !search || q.toLowerCase().includes(search.toLowerCase()) || a.toLowerCase().includes(search.toLowerCase());
        const matchesCat = activeCategory === "all" || cat.category === activeCategory;
        return matchesSearch && matchesCat;
      }),
    })).filter((cat) => cat.faqs.length > 0);
  }, [search, activeCategory, lang]);

  const totalResults = filtered.reduce((sum, cat) => sum + cat.faqs.length, 0);

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(212,160,23,0.1)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            {t("Frequently Asked Questions", "अक्सर पूछे जाने वाले सवाल")}
          </motion.h1>
          <p className="text-white/70 max-w-2xl mx-auto mb-8">
            {t("30 detailed answers for school founders. Search by keyword or browse by category.", "स्कूल संस्थापकों के लिए 30 विस्तृत जवाब।")}
          </p>
          <div className="max-w-lg mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search FAQs...", "सवाल खोजें...")}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-gold"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button onClick={() => setActiveCategory("all")} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${activeCategory === "all" ? "bg-navy text-white dark:bg-gold dark:text-navy" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"}`}>
            {t("All", "सभी")}
          </button>
          {faqData.map((cat) => (
            <button key={cat.category} onClick={() => setActiveCategory(cat.category)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${activeCategory === cat.category ? "bg-navy text-white dark:bg-gold dark:text-navy" : "bg-white dark:bg-navy-700 text-navy dark:text-white border border-cream-300 dark:border-navy-600"}`}>
              {lang === "hi" ? cat.categoryHi : cat.category}
            </button>
          ))}
        </div>

        {search && <div className="text-sm text-muted-foreground mb-4">{totalResults} {t("results for", "परिणाम")} &ldquo;{search}&rdquo;</div>}

        {/* FAQ Sections */}
        <div className="space-y-8">
          {filtered.map((cat) => (
            <div key={cat.category}>
              <h2 className="font-playfair text-xl font-bold text-navy dark:text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-gold rounded-full" />
                {lang === "hi" ? cat.categoryHi : cat.category}
              </h2>
              <div className="space-y-3">
                {cat.faqs.map((faq, fi) => {
                  const faqId = `${cat.category}-${fi}`;
                  const isOpen = openFaq === faqId;
                  return (
                    <div key={fi} className={`rounded-xl border overflow-hidden transition-all ${isOpen ? "border-gold/40 shadow-md" : "border-cream-300 dark:border-navy-600"} bg-white dark:bg-navy-800`}>
                      <button onClick={() => setOpenFaq(isOpen ? null : faqId)} className="w-full text-left p-4 flex items-start gap-3">
                        <div className="flex-1">
                          <p className="font-semibold text-navy dark:text-white text-sm leading-snug">
                            {lang === "hi" ? faq.qHi : faq.q}
                          </p>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 border-t border-cream-300 dark:border-navy-600">
                          <p className="text-sm text-muted-foreground leading-relaxed pt-4">
                            {lang === "hi" ? faq.aHi : faq.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 bg-navy rounded-2xl p-8 text-center">
          <MessageCircle className="w-10 h-10 text-gold mx-auto mb-4" />
          <h3 className="font-playfair text-2xl font-bold text-white mb-3">
            {t("Still have questions?", "अभी भी सवाल हैं?")}
          </h3>
          <p className="text-white/60 mb-6">{t("Chat with us on WhatsApp — we respond within 24 hours.", "WhatsApp पर हमसे बात करें — हम 24 घंटे के भीतर जवाब देते हैं।")}</p>
          <a
            href="https://wa.me/919876543210?text=Hello%2C%20I%20have%20a%20question%20about%20opening%20a%20school"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20b857] text-white font-semibold transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            {t("Chat on WhatsApp", "WhatsApp पर बात करें")}
          </a>
        </div>
      </div>
    </div>
  );
}
