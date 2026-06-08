"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { useLang } from "@/context/language-context";

const footerLinks = {
  guide: [
    { href: "/roadmap", en: "A-Z Roadmap", hi: "A-Z रोडमैप" },
    { href: "/boards", en: "Board Comparison", hi: "बोर्ड तुलना" },
    { href: "/legal", en: "Legal Guide", hi: "कानूनी गाइड" },
    { href: "/finance", en: "Finance & Funding", hi: "वित्त और फंडिंग" },
    { href: "/staff", en: "Staff Hiring", hi: "स्टाफ भर्ती" },
  ],
  tools: [
    { href: "/checklist", en: "Launch Checklist", hi: "लॉन्च चेकलिस्ट" },
    { href: "/finance", en: "Investment Calculator", hi: "निवेश कैलकुलेटर" },
    { href: "/faq", en: "FAQ", hi: "सवाल-जवाब" },
    { href: "/challenges", en: "Common Challenges", hi: "सामान्य चुनौतियाँ" },
    { href: "/downloads", en: "Free Downloads", hi: "मुफ्त डाउनलोड" },
  ],
  resources: [
    { href: "https://cbseaff.nic.in", en: "CBSE Affiliation Portal", hi: "CBSE पोर्टल", external: true },
    { href: "https://udiseplus.gov.in", en: "UDISE+ Portal", hi: "UDISE+ पोर्टल", external: true },
    { href: "https://rte.mhrd.gov.in", en: "RTE Act Portal", hi: "RTE एक्ट पोर्टल", external: true },
    { href: "https://ncert.nic.in", en: "NCERT", hi: "NCERT", external: true },
    { href: "https://samagrashiksha.in", en: "Samagra Shiksha", hi: "समग्र शिक्षा", external: true },
  ],
};

export default function Footer() {
  const { lang } = useLang();

  return (
    <footer className="bg-navy text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-navy" />
              </div>
              <div>
                <div className="font-playfair font-bold text-xl leading-none">EduFounder India</div>
                <div className="text-gold text-xs mt-0.5">
                  {lang === "hi" ? "आपका स्कूल। आपकी विरासत।" : "Your School. Your Legacy."}
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              {lang === "hi"
                ? "भारत का #1 गाइड जो आपको खरोंच से अंग्रेजी माध्यम स्कूल खोलने में मदद करता है।"
                : "India's #1 comprehensive guide for opening an English medium school from scratch. Trusted by 10,000+ school founders."}
            </p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold" />
                <span>support@edufounderindia.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span>New Delhi, India 110001</span>
              </div>
            </div>
          </div>

          {/* Guide Links */}
          <div>
            <h3 className="font-playfair font-semibold text-gold mb-4">
              {lang === "hi" ? "गाइड" : "The Guide"}
            </h3>
            <ul className="space-y-2">
              {footerLinks.guide.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {lang === "hi" ? link.hi : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="font-playfair font-semibold text-gold mb-4">
              {lang === "hi" ? "टूल्स" : "Tools"}
            </h3>
            <ul className="space-y-2">
              {footerLinks.tools.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {lang === "hi" ? link.hi : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-playfair font-semibold text-gold mb-4">
              {lang === "hi" ? "सरकारी पोर्टल" : "Govt. Portals"}
            </h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {lang === "hi" ? link.hi : link.en}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2024 EduFounder India. {lang === "hi" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <span>
              {lang === "hi"
                ? "⚠️ सभी जानकारी केवल शैक्षिक उद्देश्यों के लिए है।"
                : "⚠️ Information is for educational purposes only."}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
