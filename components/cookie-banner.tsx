"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookies-accepted", "true");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-navy dark:bg-navy-700 text-white rounded-2xl shadow-2xl border border-white/10 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Cookie className="w-6 h-6 text-gold flex-shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-sm text-white/80 flex-1">
              We use cookies to enhance your experience and analyze site traffic.
              By continuing, you agree to our use of cookies.{" "}
              <a href="#" className="text-gold underline">Learn more</a>
            </p>
            <div className="flex gap-2">
              <button
                onClick={accept}
                className="px-4 py-2 bg-gold hover:bg-gold-400 text-navy text-sm font-semibold rounded-lg transition-colors"
              >
                Accept
              </button>
              <button
                onClick={() => setShow(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
