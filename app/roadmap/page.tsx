"use client";

import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  CheckCircle, Circle, Clock, FileText, AlertTriangle,
  ChevronDown, ChevronRight, MapPin, Scale, Building2,
  Award, IndianRupee, Users, BookOpen, UserCheck,
  Briefcase, TrendingUp, ArrowLeft
} from "lucide-react";
import { useLang } from "@/context/language-context";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

interface RoadmapStep {
  step: number;
  icon: React.ElementType;
  titleEn: string;
  titleHi: string;
  timeEn: string;
  timeHi: string;
  contentEn: string;
  contentHi: string;
  checklist: string[];
  documents: string[];
  mistakes: string[];
}

const roadmapData: RoadmapStep[] = [
  {
    step: 1,
    icon: MapPin,
    titleEn: "Land & Location Selection",
    titleHi: "जमीन और स्थान चयन",
    timeEn: "1–3 months",
    timeHi: "1–3 महीने",
    contentEn: "Choosing the right land is the foundation of your school project. CBSE requires minimum 1 acre in metro cities, 1.5 acres in sub-urban, and 2 acres in rural areas. ICSE has similar norms. State boards are more flexible — some states allow 3,000–5,000 sq ft plots for primary sections. Location matters hugely: a school near residential colonies, away from factories/noise, with good road connectivity succeeds faster. Own land gives you stability; rented land reduces initial investment but adds operational risk. Ensure clear title, no litigation, and proper zoning (educational use permitted). Municipal or Gram Panchayat permission for educational use is mandatory before construction.",
    contentHi: "सही जमीन चुनना आपके स्कूल प्रोजेक्ट की नींव है। CBSE मेट्रो शहरों में न्यूनतम 1 एकड़, उप-शहरी में 1.5 एकड़ और ग्रामीण क्षेत्रों में 2 एकड़ की आवश्यकता है। स्थान बहुत मायने रखता है।",
    checklist: [
      "Verify land ownership / clear title documents",
      "Check zoning for educational use in local municipality / panchayat",
      "Measure total area (meet board minimum requirements)",
      "Check road connectivity and accessibility",
      "Assess proximity to target student population",
      "Verify no industrial / noise pollution sources nearby",
      "Get soil test done for construction suitability",
      "Check water supply & electricity availability",
    ],
    documents: [
      "Sale deed / lease deed of land",
      "7/12 extract (mutation record)",
      "No Objection Certificate from local body for educational use",
      "Encumbrance certificate (no loans against land)",
      "Layout plan / survey map",
    ],
    mistakes: [
      "Buying land without verifying educational zoning — leads to rejection of NOC",
      "Underestimating land area vs board requirements",
      "Choosing a location far from residential areas — low student catchment",
      "Not checking litigation status of land",
    ],
  },
  {
    step: 2,
    icon: Scale,
    titleEn: "Legal Entity Registration",
    titleHi: "कानूनी संस्था पंजीकरण",
    timeEn: "2–4 months",
    timeHi: "2–4 महीने",
    contentEn: "All private schools in India must run under a non-profit legal entity. You have three options: (1) Society under Societies Registration Act 1860 — most popular, requires 7+ members, governed by MOA + Bye-Laws, registered with Registrar of Societies. (2) Trust under Indian Trusts Act 1882 — requires 2+ trustees, Trust Deed, registered with Sub-Registrar. (3) Section 8 Company under Companies Act 2013 — requires 2+ directors, MOA + AOA, registered with MCA (Registrar of Companies). Once registered, apply for PAN, open a bank account in the entity's name, then apply for 12A (income tax exemption) and 80G (donor tax benefit) from Income Tax Department. This is mandatory for most school board affiliations and grants.",
    contentHi: "भारत में सभी निजी स्कूलों को गैर-लाभकारी कानूनी संस्था के तहत चलना होगा। तीन विकल्प हैं: सोसायटी, ट्रस्ट, या सेक्शन 8 कंपनी।",
    checklist: [
      "Choose entity type (Society / Trust / Section 8) based on state preference",
      "Draft MOA and Bye-Laws (Society) or Trust Deed (Trust)",
      "Register with Registrar of Societies or Sub-Registrar",
      "Get PAN for the entity",
      "Open dedicated bank account in entity name",
      "Apply for 12A registration (Income Tax)",
      "Apply for 80G registration (within 3 months of 12A)",
      "Register for GST if turnover crosses ₹20L (for non-educational services)",
    ],
    documents: [
      "Memorandum of Association (MOA) with objectives clause for education",
      "Bye-Laws / Trust Deed",
      "ID proofs of all founder members",
      "Address proof of registered office",
      "Photographs of all office bearers",
      "Affidavit from president/secretary",
    ],
    mistakes: [
      "Not including 'education' as primary objective in MOA — causes rejection",
      "Using personal bank account for school funds — violates RTE Act",
      "Skipping 12A/80G — loses tax benefits and grant eligibility",
      "Not having minimum required members at Society registration",
    ],
  },
  {
    step: 3,
    icon: FileText,
    titleEn: "NOC & State Permissions",
    titleHi: "NOC और राज्य अनुमतियाँ",
    timeEn: "3–6 months",
    timeHi: "3–6 महीने",
    contentEn: "Before you can operate, you need a No Objection Certificate (NOC) from the State Education Department. The process varies by state but typically involves: submitting an application to the District Education Officer (DEO) or Block Education Officer (BEO), inspection of the proposed premises, verification of land documents, and approval from state-level authority. In Maharashtra, it's through the School Education Department. In UP, through the District Basic Education Officer. In Delhi, through DoE. The NOC is typically provisional for the first 3 years, then converted to permanent after satisfactory inspection. Some states require a 'Essentiality Certificate' proving there's no adequate school in that area before issuing NOC. Fire safety NOC, building approval from municipality, and water/sanitation NOC are additional permissions required.",
    contentHi: "संचालन से पहले राज्य शिक्षा विभाग से NOC आवश्यक है। प्रक्रिया राज्य के अनुसार अलग-अलग होती है।",
    checklist: [
      "Identify correct authority for NOC in your state (DEO / BEO / DoE)",
      "Compile all land documents + entity registration proof",
      "Submit NOC application with prescribed fees",
      "Get building plan approval from Municipal Corporation",
      "Get Fire Safety NOC from Fire Department",
      "Get Water & Sanitation approval",
      "Ensure building construction matches approved plans",
      "Schedule and clear inspection by education department officials",
    ],
    documents: [
      "NOC application form (state-specific)",
      "Land ownership / lease documents",
      "Society/Trust registration certificate",
      "Building plan (approved by municipality)",
      "Affidavit by school management",
      "Demand draft for application fee (₹5,000–₹25,000 depending on state)",
      "Map showing location and catchment area",
    ],
    mistakes: [
      "Applying without completing construction — inspectors reject incomplete sites",
      "Not knowing state-specific forms — causes delays",
      "Missing Essentiality Certificate requirement in some states",
      "Ignoring fire safety NOC — mandatory for safety compliance",
    ],
  },
  {
    step: 4,
    icon: Award,
    titleEn: "Board Selection Strategy",
    titleHi: "बोर्ड चयन रणनीति",
    timeEn: "1–2 months (decision)",
    timeHi: "1–2 महीने (निर्णय)",
    contentEn: "Choosing a board is a strategic decision that determines your curriculum, fees, target market, and long-term positioning. CBSE is the most popular choice for most Indian school founders — nationally recognized, Hindi-friendly, large teacher pool, and the easiest to find students for. ICSE suits premium urban markets but has stricter infrastructure norms and smaller teacher availability. State Board is the easiest to affiliate with but limits to local market and perceived as lower prestige. IB and Cambridge are for the premium international market, requiring heavy investment (₹5–15 Cr+) and specialized faculty. Choose CBSE if: you're in Tier 2/3 city, budget is ₹1–5 Cr, target is middle-income families. Choose ICSE if: premium urban, budget is ₹3–10 Cr. Choose State Board if: rural/semi-urban, minimal investment, focus on volume. Once decided, visit cbseaff.nic.in or the respective board portal and download the Affiliation Bye-Laws before proceeding.",
    contentHi: "बोर्ड चुनना एक रणनीतिक निर्णय है जो पाठ्यक्रम, शुल्क और लक्ष्य बाजार निर्धारित करता है।",
    checklist: [
      "Research board requirements — infrastructure, staff qualifications, fees",
      "Survey local parent preferences (what board do competitors use?)",
      "Assess your budget vs board investment requirements",
      "Visit cbseaff.nic.in / cisce.org / your state board portal",
      "Download Affiliation Bye-Laws of chosen board",
      "Identify nearest schools of same board to understand competition",
      "Plan fee structure based on board positioning",
      "Confirm board is recognized in your target geography",
    ],
    documents: [
      "Affiliation Bye-Laws (download from board website)",
      "Application form for provisional affiliation",
      "Affiliation fee structure (varies by board and class)",
    ],
    mistakes: [
      "Choosing IB/Cambridge without ₹5Cr+ budget — project fails midway",
      "Ignoring parent survey — opening ICSE in a CBSE-preference area",
      "Not reading Affiliation Bye-Laws before land selection",
      "Assuming all boards have same infrastructure requirements",
    ],
  },
  {
    step: 5,
    icon: Building2,
    titleEn: "Infrastructure as per RTE Norms",
    titleHi: "RTE मानदंडों के अनुसार बुनियादी ढांचा",
    timeEn: "6–18 months (construction)",
    timeHi: "6–18 महीने (निर्माण)",
    contentEn: "Under RTE Act 2009, Schedule provides minimum infrastructure norms. Class 1–5: each classroom minimum 25 sq m (270 sq ft). Class 6–8: same minimum size. The school must have: separate toilets for boys and girls (1 per 40 students), drinking water facility, library, playground, barrier-free access for differently-abled students, kitchen if mid-day meal is served, and a principal's room. CBSE norms require: minimum 8 classrooms for Class 1–8 affiliation, science lab for Class 9+, computer lab, library, medical/first-aid room, staff room. Build quality matters — well-ventilated classrooms with natural light, good acoustics, and safety features. Typical construction cost: ₹800–1,200 per sq ft for basic quality, ₹1,500–2,500 per sq ft for premium. A 10,000 sq ft school building costs ₹80L–₹2.5 Cr depending on quality and location.",
    contentHi: "RTE अधिनियम 2009 के तहत न्यूनतम बुनियादी ढांचे के मानदंड निर्धारित हैं। प्रत्येक कक्षा का न्यूनतम क्षेत्र 25 वर्ग मीटर होना चाहिए।",
    checklist: [
      "Design building as per board specifications + RTE Act Schedule",
      "Plan minimum classrooms required for initial classes",
      "Include separate toilet blocks (gender-segregated)",
      "Plan drinking water facility (RO + taps at child height)",
      "Include library room and stock minimum 200+ books",
      "Plan computer lab (minimum 10 computers for Class 6+ affiliation)",
      "Ensure barrier-free access (ramps, rails) for differently-abled",
      "Get building construction quality certified (structural safety)",
      "Install CCTV cameras (mandatory in many states post-2016)",
    ],
    documents: [
      "Approved building plan from Municipal Corporation",
      "Structural stability certificate from registered architect",
      "Completion certificate from municipal body",
      "Fire safety certificate",
      "Potable water quality test report",
    ],
    mistakes: [
      "Building without approved plan — demolition orders by authorities",
      "Classroom size below 25 sq m — CBSE rejection",
      "Missing separate girls' toilet — automatic NOC rejection",
      "Skipping barrier-free access — RTE violation",
    ],
  },
  {
    step: 6,
    icon: Award,
    titleEn: "Board Affiliation Process",
    titleHi: "बोर्ड संबद्धता प्रक्रिया",
    timeEn: "1–3 years",
    timeHi: "1–3 साल",
    contentEn: "CBSE Affiliation: Apply on cbseaff.nic.in for provisional affiliation. Required documents: NOC from state, land ownership/lease, building completion certificate, staff list with qualifications, fee structure, and affiliation fees (₹5,000–₹1.5L depending on class). CBSE sends an inspection team which verifies all physical infrastructure, staff qualifications, financial status, and documentation. If approved, you get Affiliation No. and can start classes. First affiliation is for Class 1–5, then Class 6–8, then 9–10 (Secondary), then 11–12 (Senior Secondary). Each upgrade requires fresh application and inspection. CBSE charges: ₹5,000 for Primary (1–5), ₹15,000 for Upper Primary (6–8), ₹1,05,000 for Secondary (9–10), ₹1,50,000 for Senior Secondary (11–12) as of 2024. For ICSE, apply through cisce.org. State Board affiliation is through respective State Boards — generally easier and faster (6–18 months).",
    contentHi: "CBSE संबद्धता: cbseaff.nic.in पर अनंतिम संबद्धता के लिए आवेदन करें।",
    checklist: [
      "Create account on cbseaff.nic.in (CBSE) or board portal",
      "Complete all pre-affiliation requirements (NOC, building, staff)",
      "Submit online application with all supporting documents",
      "Pay affiliation fee (DD in favour of Secretary, CBSE)",
      "Prepare for inspection — ensure everything is in order",
      "Maintain student records + admission register",
      "Display fee schedule on school notice board",
      "Maintain Admission Committee per state fee regulation Act",
    ],
    documents: [
      "State government NOC (certified copy)",
      "Society/Trust registration certificate",
      "Land ownership/lease documents",
      "Building completion certificate",
      "Staff biodata with qualification proofs",
      "Financial statements of previous years",
      "Fee structure (School Fee Regulation)",
      "Affiliation application fee (demand draft)",
    ],
    mistakes: [
      "Applying before getting state NOC — automatic rejection",
      "Not meeting teacher qualification norms — inspection failure",
      "Missing documents in application — causes months of delay",
      "Not maintaining proper admission registers from Day 1",
    ],
  },
  {
    step: 7,
    icon: IndianRupee,
    titleEn: "Finance & Investment Planning",
    titleHi: "वित्त और निवेश योजना",
    timeEn: "Ongoing from Day 1",
    timeHi: "पहले दिन से चालू",
    contentEn: "Total investment for a school varies widely: Tier 1 city + own land: ₹3–8 Cr. Tier 2 city + own land: ₹1.5–4 Cr. Tier 3/rural + own land: ₹50L–2 Cr. Main cost heads: Land (if buying) 30–50% of total investment. Construction 25–40%. Furniture + equipment 10–15%. Library + lab 3–5%. Staff recruitment + training 5%. Working capital for Year 1 operations 10–15%. Revenue model: Tuition fee (60–70% of total revenue). Transport fee (15–20%). Uniform & stationery (5%). Exam fee, activity fee (5%). Annual Day, sports fee (3%). Break-even typically comes in Year 3–4 with 200+ students. Funding sources: Education loans from SBI (upto ₹2 Cr at 9–11%), PNB, Bank of Baroda. NABARD grants for rural schools. CSR funding from corporates. Samagra Shiksha Abhiyan government schemes.",
    contentHi: "कुल निवेश व्यापक रूप से भिन्न होता है: टियर 1 शहर में ₹3-8 Cr, टियर 2 में ₹1.5-4 Cr।",
    checklist: [
      "Create detailed financial model (3-year projection)",
      "Identify all cost heads before starting",
      "Explore education loan options (SBI/PNB — upto ₹2 Cr)",
      "Apply for CSR funding from local corporates if applicable",
      "Explore NABARD schemes if in rural area",
      "Set conservative revenue projections for Year 1",
      "Create emergency fund (6 months operating expenses)",
      "Open separate bank accounts for capex and operations",
      "Implement proper accounting from Day 1 (Tally or school ERP)",
    ],
    documents: [
      "Project report / DPR (Detailed Project Report) for bank loan",
      "3-year financial projection with assumptions",
      "Audited financial statements (after Year 1)",
      "Fee structure with RTE 25% provision",
    ],
    mistakes: [
      "Underestimating working capital for first 2 years",
      "Mixing personal and school funds",
      "Not planning for RTE 25% reimbursement (it comes late)",
      "Over-investing in land and under-investing in quality teachers",
    ],
  },
  {
    step: 8,
    icon: Users,
    titleEn: "Staff Hiring & Qualification",
    titleHi: "स्टाफ भर्ती और योग्यता",
    timeEn: "2–3 months before opening",
    timeHi: "खुलने से 2-3 महीने पहले",
    contentEn: "CBSE requires: Principal with M.Ed + 5 years experience (or PG + B.Ed + 5 years). PGT (Class 11–12): PG in subject + B.Ed. TGT (Class 6–10): Graduation in subject + B.Ed. PRT (Class 1–5): Intermediate + D.El.Ed (formerly BTC/D.Ed). CTET Paper 1 for Class 1–5, CTET Paper 2 for Class 6–8 (mandatory under NCTE norms). Salary ranges: Principal ₹40,000–80,000/month. PGT ₹25,000–45,000/month. TGT ₹18,000–35,000/month. PRT ₹12,000–22,000/month. Non-teaching staff: Accountant ₹15,000–25,000, Peon/Ayah ₹8,000–12,000, Security ₹10,000–15,000. ESI (Employee State Insurance) and PF (Provident Fund) are mandatory for staff above ₹21,000/month. Sources: NaukriGuru.com, TeacherOn.com, B.Ed college placement cells, local WhatsApp/Facebook groups.",
    contentHi: "CBSE के लिए: प्रिंसिपल M.Ed + 5 साल अनुभव। PGT: PG + B.Ed। TGT: स्नातक + B.Ed। PRT: इंटर + D.El.Ed।",
    checklist: [
      "Hire Principal first (3–4 months before opening)",
      "Create staff requirement chart by class and subject",
      "Advertise on NaukriGuru, TeacherOn, local B.Ed colleges",
      "Verify all qualification documents (degree certificates, CTET)",
      "Conduct demo classes for teacher candidates",
      "Issue formal appointment letters before joining",
      "Register all staff with ESI and PF within 30 days of joining",
      "Create staff service records / personal files",
    ],
    documents: [
      "Educational qualification certificates (verified copies)",
      "CTET/STET certificate",
      "Experience certificates from previous employers",
      "Character certificate",
      "Medical fitness certificate",
      "Appointment letter + acceptance letter",
    ],
    mistakes: [
      "Hiring unqualified teachers to save money — CBSE inspection failure",
      "Not verifying CTET requirement for PRT/TGT",
      "Delaying ESI/PF registration — attracts penalties",
      "Not issuing formal appointment letters — creates disputes",
    ],
  },
  {
    step: 9,
    icon: BookOpen,
    titleEn: "Curriculum & NEP 2020",
    titleHi: "पाठ्यक्रम और NEP 2020",
    timeEn: "3–6 months",
    timeHi: "3–6 महीने",
    contentEn: "National Education Policy (NEP) 2020 is now the guiding framework for all Indian schools. Key changes from NEP 2020: (1) New 5+3+3+4 structure (Foundational 5 years, Preparatory 3 years, Middle 3 years, Secondary 4 years) replacing the old 10+2 structure. (2) Mother tongue / regional language as medium of instruction up to Grade 5. (3) Coding introduced from Class 6. (4) Activity-based, experiential learning replacing rote learning. (5) No annual board exams until Class 10 — formative assessments. (6) Report cards to reflect holistic learning — not just marks. For CBSE: NCERT textbooks are standard. CBSE has already started implementing NEP 2020 from 2023–24 with competency-based education. Implement: Continuous Comprehensive Evaluation (CCE), Project-Based Learning (PBL), Morning Assembly, Sports Period, Library Period. Purchase NCERT textbooks + CBSE activity kits.",
    contentHi: "राष्ट्रीय शिक्षा नीति 2020 अब सभी भारतीय स्कूलों के लिए मार्गदर्शक ढांचा है।",
    checklist: [
      "Study NEP 2020 document (free at education.gov.in)",
      "Plan class schedule per NEP 2020 recommendations",
      "Procure NCERT textbooks for all classes",
      "Design activity-based learning modules",
      "Plan Continuous Comprehensive Evaluation (CCE) system",
      "Create Annual Academic Calendar before school opens",
      "Plan sports, library, art & craft periods in timetable",
      "Train teachers on competency-based assessment",
    ],
    documents: [
      "Annual Academic Calendar",
      "Lesson plan format for teachers",
      "CCE assessment format and grade sheet templates",
      "Library catalog of all books",
    ],
    mistakes: [
      "Ignoring NEP 2020 and running old-style rote learning school",
      "Not planning for mother tongue instruction in early grades",
      "Missing co-curricular activities — reduces student retention",
      "No annual academic calendar — chaotic operations",
    ],
  },
  {
    step: 10,
    icon: UserCheck,
    titleEn: "Admissions & RTE 25% Quota",
    titleHi: "प्रवेश और RTE 25% आरक्षण",
    timeEn: "Ongoing — February to June each year",
    timeHi: "चल रहा — हर साल फरवरी से जून",
    contentEn: "Under Section 12(1)(c) of RTE Act 2009, every private unaided school must reserve 25% seats in entry-level class for children from EWS (Economically Weaker Sections) and disadvantaged groups. These seats are reimbursed by the state government at per-child expenditure rate (varies by state: ₹400–1,500 per student per month). Admission process: Applications in February–March. Lottery system by April 30 (in most states). Parents submit income certificate, caste certificate, and residence proof. School must admit these students from June/July. Maintain separate RTE register. Important: Charging any fee from RTE students is illegal. Cannot discriminate or provide inferior quality to RTE students. Reimbursement comes 6–12 months late typically — plan cash flow accordingly. Also plan a general admission process: application form, fee payment, class readiness assessment (not an entrance exam — prohibited by RTE for Grades 1–8).",
    contentHi: "RTE अधिनियम 2009 की धारा 12(1)(c) के तहत, हर निजी स्कूल को EWS बच्चों के लिए 25% सीटें आरक्षित करनी होंगी।",
    checklist: [
      "Announce 25% RTE seats before February each year",
      "Register on state RTE portal for seat management",
      "Conduct lottery (not selective test) for RTE seats",
      "Maintain separate RTE admission register",
      "Submit reimbursement claim to state government quarterly",
      "Create admission brochure with fee structure (transparent)",
      "Set up admission committee as required by state law",
      "Plan pre-school awareness campaign (banners, newspaper)",
    ],
    documents: [
      "Admission Application Form",
      "RTE admission register",
      "Fee regulation display on notice board",
      "Parent consent form",
      "Birth certificate requirement for admission",
    ],
    mistakes: [
      "Charging fees from RTE students — attracts huge penalty",
      "Conducting entrance test for Class 1 — RTE violation",
      "Not submitting RTE reimbursement claim on time",
      "Not maintaining separate RTE register — causes audit issues",
    ],
  },
  {
    step: 11,
    icon: Briefcase,
    titleEn: "Day-to-Day School Management",
    titleHi: "दैनिक स्कूल प्रबंधन",
    timeEn: "Year-round",
    timeHi: "साल भर",
    contentEn: "Effective school management requires systems. Key systems to set up: (1) School Management Software (ERP) — use SchoolBell, MySchool, or School ERP for attendance, fee collection, academics, and communication. (2) Student Information System — maintain records of all students, parents, and academic progress. (3) Fee Collection System — online payment gateway (Razorpay, Paytm for Business) reduces cash handling. (4) Parent Communication — WhatsApp groups, SMS alerts for attendance, events, and progress. (5) Staff Attendance — biometric system mandatory in most states for government inspection. (6) Academic Calendar — plan all events, exams, PTMs 3 months in advance. (7) School Management Committee (SMC) — as required by RTE, mandatory monthly meetings with minutes maintained. UDISE+ data submission annually to government (udiseplus.gov.in). Annual school inspection by DEO — prepare documentation.",
    contentHi: "प्रभावी स्कूल प्रबंधन के लिए सिस्टम की आवश्यकता है।",
    checklist: [
      "Implement school ERP software from Day 1",
      "Set up biometric attendance for all staff",
      "Create WhatsApp groups for each class (parent communication)",
      "Conduct SMC meeting monthly (maintain minutes)",
      "Update UDISE+ portal annually (October–November)",
      "Prepare for annual DEO inspection with all documents ready",
      "Conduct Parent-Teacher Meetings (PTM) quarterly",
      "Maintain scholarship register, bus register, library register",
    ],
    documents: [
      "UDISE data submission",
      "SMC meeting minutes register",
      "Log books / visitor's register",
      "Attendance registers (separate for students and staff)",
      "Examination and result records",
      "Medical inspection report (annual)",
    ],
    mistakes: [
      "No school ERP — manual chaos as school grows beyond 200 students",
      "Skipping SMC meetings — violation of RTE",
      "Late UDISE submission — government grants get blocked",
      "No parent communication system — leads to trust deficit",
    ],
  },
  {
    step: 12,
    icon: TrendingUp,
    titleEn: "Growth, Scale & Legacy Building",
    titleHi: "विकास, विस्तार और विरासत निर्माण",
    timeEn: "Year 3 onwards",
    timeHi: "साल 3 के बाद",
    contentEn: "Once your school stabilizes with 200–300 students and positive cash flow, it's time to plan growth. Growth levers: (1) Add higher classes — if you started with 1–5, affiliate for 6–8, then 9–10. Each class addition increases revenue. (2) Add revenue streams — school transport, uniforms, stationery, summer camp, coaching classes, teacher training programs. (3) Improve results — board exam results are the #1 marketing tool. Focus on Class 10 and 12 results from Year 1. (4) Build brand — annual sports day, cultural programs, social media, newspaper coverage. (5) Expand capacity — add more sections as demand grows. (6) Second campus — once first school has 600+ students, plan second campus in another area. (7) Franchise model — some successful schools become chain schools. Building a legacy: Name the school after your family or a respected community figure. Create a scholarship program. Build a school museum / wall of fame. These create emotional attachment that drives retention.",
    contentHi: "एक बार जब आपका स्कूल 200-300 छात्रों के साथ स्थिर हो जाता है, तो विकास की योजना बनाएं।",
    checklist: [
      "Apply for higher class affiliation (6–8, then 9–10) in Year 2–3",
      "Launch school transport (20% revenue boost)",
      "Create social media presence (Facebook, Instagram, YouTube)",
      "Participate in state-level competitions to build brand",
      "Establish alumni association from Year 3",
      "Create annual school magazine",
      "Apply for government quality certifications (ISO, CBSE awards)",
      "Plan second campus feasibility study by Year 5",
    ],
    documents: [
      "Affiliation upgrade application (Class 9–10 / 11–12)",
      "School improvement plan (3-year)",
      "Annual reports for transparency and branding",
    ],
    mistakes: [
      "Expanding too fast before achieving financial stability",
      "Not investing in results improvement — hurts admissions",
      "Ignoring social media — losing to competitor schools",
      "Not recognizing good teachers — leads to attrition",
    ],
  },
];

export default function RoadmapPage() {
  const { lang, t } = useLang();
  const [expandedStep, setExpandedStep] = useState<number | null>(1);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const toggleStep = (step: number) => {
    setExpandedStep(expandedStep === step ? null : step);
  };

  const toggleComplete = (e: React.MouseEvent, step: number) => {
    e.stopPropagation();
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(step)) next.delete(step);
      else next.add(step);
      return next;
    });
  };

  const progress = Math.round((completedSteps.size / roadmapData.length) * 100);

  return (
    <div className="min-h-screen bg-cream dark:bg-navy-900 pt-16">
      {/* Header */}
      <div className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,160,23,0.15)_0%,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-gold/70 hover:text-gold text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> {t("Back to Home", "होम पर वापस")}
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            {t("Complete School Founding Roadmap", "स्कूल संस्थापना का पूरा रोडमैप")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 max-w-2xl mx-auto text-lg mb-8"
          >
            {t("12 comprehensive steps — from finding land to building a legacy. Each step has detailed guidance, checklists, and documents.", "12 व्यापक चरण — जमीन खोजने से विरासत बनाने तक।")}
          </motion.p>

          {/* Progress */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-md mx-auto"
          >
            <div className="flex items-center justify-between text-sm text-white/70 mb-2">
              <span>{t("Your Progress", "आपकी प्रगति")}</span>
              <span>{completedSteps.size}/12 {t("steps", "चरण")}</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gold rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="text-gold text-sm mt-2 font-medium">{progress}% {t("Complete", "पूर्ण")}</div>
          </motion.div>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {roadmapData.map((step, i) => {
            const isExpanded = expandedStep === step.step;
            const isCompleted = completedSteps.has(step.step);
            const Icon = step.icon;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isCompleted
                    ? "border-forest/50 bg-forest/5 dark:bg-forest/10"
                    : "border-cream-300 dark:border-navy-600 bg-white dark:bg-navy-800"
                } ${isExpanded ? "shadow-lg" : "hover:shadow-md"}`}
              >
                {/* Step Header */}
                <button
                  onClick={() => toggleStep(step.step)}
                  className="w-full text-left p-5 flex items-center gap-4"
                >
                  <button
                    onClick={(e) => toggleComplete(e, step.step)}
                    className="flex-shrink-0"
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-7 h-7 text-forest" />
                    ) : (
                      <Circle className="w-7 h-7 text-muted-foreground hover:text-gold transition-colors" />
                    )}
                  </button>

                  <div className="w-10 h-10 rounded-xl bg-gold/10 dark:bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-md">
                        STEP {step.step}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {lang === "hi" ? step.timeHi : step.timeEn}
                      </span>
                    </div>
                    <h3 className="font-playfair font-bold text-navy dark:text-white text-lg mt-1">
                      {lang === "hi" ? step.titleHi : step.titleEn}
                    </h3>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Step Content */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-5 pb-6"
                  >
                    <div className="border-t border-cream-300 dark:border-navy-600 pt-5 space-y-6">
                      {/* Content */}
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {lang === "hi" ? step.contentHi : step.contentEn}
                      </p>

                      <div className="grid md:grid-cols-3 gap-5">
                        {/* Checklist */}
                        <div className="md:col-span-1">
                          <h4 className="font-semibold text-navy dark:text-white text-sm mb-3 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-forest" />
                            {t("Action Checklist", "कार्य चेकलिस्ट")}
                          </h4>
                          <ul className="space-y-2">
                            {step.checklist.map((item, j) => (
                              <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Documents */}
                        <div>
                          <h4 className="font-semibold text-navy dark:text-white text-sm mb-3 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-500" />
                            {t("Documents Needed", "आवश्यक दस्तावेज़")}
                          </h4>
                          <ul className="space-y-2">
                            {step.documents.map((doc, j) => (
                              <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                                {doc}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Mistakes */}
                        <div>
                          <h4 className="font-semibold text-navy dark:text-white text-sm mb-3 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                            {t("Common Mistakes", "सामान्य गलतियाँ")}
                          </h4>
                          <ul className="space-y-2">
                            {step.mistakes.map((m, j) => (
                              <li key={j} className="flex items-start gap-2 text-xs text-amber-700 dark:text-amber-400">
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                                {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button
                        onClick={(e) => toggleComplete(e, step.step)}
                        className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isCompleted
                            ? "bg-forest/10 text-forest border border-forest/20 hover:bg-forest/20"
                            : "bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20"
                        }`}
                      >
                        {isCompleted
                          ? t("✓ Mark as Incomplete", "✓ अपूर्ण चिह्नित करें")
                          : t("Mark as Complete ✓", "पूर्ण चिह्नित करें ✓")}
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Next steps CTA */}
        <div className="mt-12 text-center">
          <div className="bg-navy rounded-2xl p-8 text-center">
            <h3 className="font-playfair text-2xl font-bold text-white mb-3">
              {t("Ready to Take the Next Step?", "अगला कदम उठाने के लिए तैयार हैं?")}
            </h3>
            <p className="text-white/60 mb-6 text-sm">
              {t("Download the complete School Launch Checklist or Calculate your investment.", "पूरी School Launch Checklist डाउनलोड करें या अपना निवेश कैलकुलेट करें।")}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/checklist" className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy font-semibold transition-all">
                {t("Interactive Checklist", "इंटरेक्टिव चेकलिस्ट")}
              </Link>
              <Link href="/finance" className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-all">
                {t("Investment Calculator", "निवेश कैलकुलेटर")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
