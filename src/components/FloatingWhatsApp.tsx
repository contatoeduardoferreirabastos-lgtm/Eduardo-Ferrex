import { useState, useEffect } from "react";
import { CONTACT_INFO } from "../data";
import { MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingWhatsApp() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 max-w-xs sm:max-w-sm pointer-events-none">
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-neutral-900 border border-neutral-800 p-4 rounded-none shadow-2xl relative pointer-events-auto flex gap-3 overflow-hidden"
          >
            {/* Mini Avatar / Indicator */}
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 bg-black flex items-center justify-center border border-neutral-800">
                <span className="font-mono text-sm font-bold text-blue-400">G</span>
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-neutral-900" />
            </div>

            {/* Text details */}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Eduardo Ferrex</span>
                <button
                  onClick={() => setShowPopup(false)}
                  className="p-1 text-neutral-500 hover:text-white transition-colors"
                  aria-label="Fechar"
                  id="close-whatsapp-popup"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm font-bold text-white mt-1 leading-snug">
                Olá! Vamos analisar sua empresa e traçar um plano de crescimento?
              </p>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-blue-400 hover:text-blue-300 mt-2 transition-colors group"
                id="popup-whatsapp-link"
              >
                Iniciar Diagnóstico Grátis
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating button */}
      <motion.a
        href={CONTACT_INFO.whatsappUrl}
        target="_blank"
        referrerPolicy="no-referrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-[0_4px_30px_rgba(37,99,235,0.4)] hover:shadow-[0_4px_35px_rgba(37,99,235,0.6)] hover:bg-blue-500 transition-all duration-300 relative pointer-events-auto hover:scale-110 active:scale-95 group"
        id="floating-whatsapp-btn"
      >
        {/* Animated outer ring */}
        <span className="absolute inset-0 rounded-full bg-blue-500/40 animate-ping opacity-75" />
        <MessageSquare className="w-6 h-6 fill-white/10 group-hover:rotate-12 transition-transform duration-300" />
      </motion.a>
    </div>
  );
}
