"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  GraduationCap,
  ChevronDown,
} from "lucide-react";
import { useLang } from "@/context/language-context";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/roadmap", labelEn: "Roadmap", labelHi: "रोडमैप" },
  { href: "/boards", labelEn: "Boards", labelHi: "बोर्ड" },
  { href: "/legal", labelEn: "Legal", labelHi: "कानूनी" },
  { href: "/finance", labelEn: "Finance", labelHi: "वित्त" },
  { href: "/staff", labelEn: "Staff", labelHi: "स्टाफ" },
  { href: "/challenges", labelEn: "Challenges", labelHi: "चुनौतियाँ" },
  { href: "/checklist", labelEn: "Checklist", labelHi: "चेकलिस्ट" },
  { href: "/faq", labelEn: "FAQ", labelHi: "सवाल-जवाब" },
  { href: "/downloads", labelEn: "Downloads", labelHi: "डाउनलोड" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { lang, toggleLang } = useLang();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-navy/95 dark:bg-navy-800/95 backdrop-blur-md shadow-xl"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center group-hover:scale-110 transition-transform">
              <GraduationCap className="w-5 h-5 text-navy" />
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-playfair font-bold text-lg leading-none">
                EduFounder
              </div>
              <div className="text-gold text-xs font-medium leading-none mt-0.5">India</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 6).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "text-gold bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                {lang === "hi" ? link.labelHi : link.labelEn}
              </Link>
            ))}
            {/* More dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all">
                {lang === "hi" ? "और" : "More"}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="absolute top-full right-0 mt-1 w-44 bg-navy-500 dark:bg-navy-700 rounded-xl shadow-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
                {navLinks.slice(6).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block px-4 py-2.5 text-sm transition-colors",
                      pathname === link.href
                        ? "text-gold bg-white/10"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {lang === "hi" ? link.labelHi : link.labelEn}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all"
              title="Toggle Language"
            >
              <Languages className="w-4 h-4" />
              <span>{lang === "en" ? "हिंदी" : "EN"}</span>
            </button>

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
                title="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            {/* CTA Button */}
            <Link
              href="/checklist"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-gold hover:bg-gold-400 text-navy font-semibold text-sm transition-all hover:shadow-lg hover:shadow-gold/25"
            >
              {lang === "hi" ? "शुरू करें" : "Get Started"}
            </Link>

            {/* Mobile menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-500/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-sm font-medium transition-all",
                    pathname === link.href
                      ? "text-gold bg-white/10"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {lang === "hi" ? link.labelHi : link.labelEn}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  href="/checklist"
                  onClick={() => setIsOpen(false)}
                  className="block text-center px-4 py-3 rounded-lg bg-gold text-navy font-semibold text-sm"
                >
                  {lang === "hi" ? "अभी शुरू करें" : "Get Started Free"}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
