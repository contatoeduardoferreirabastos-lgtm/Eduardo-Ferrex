import { useState, useEffect } from "react";
import { CONTACT_INFO } from "../data";
import { MessageSquare, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Problemas", href: "#pain" },
    { name: "Solução", href: "#solution" },
    { name: "Como Funciona", href: "#how-it-works" },
    { name: "Benefícios", href: "#benefits" },
    { name: "Serviços", href: "#services" },
    { name: "Resultados", href: "#results" },
    { name: "FAQ", href: "#faq" }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-black/90 backdrop-blur-md border-b border-neutral-800"
            : "py-6 bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-white flex items-center justify-center text-black font-black text-lg transition-all duration-300">
              F
            </div>
            <span className="font-display font-black text-xl tracking-tighter text-white flex items-center gap-1">
              FERREX<span className="text-zinc-500 font-black">.</span>
              <span className="text-[10px] font-mono tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded ml-1 uppercase">
                SYSTEM
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-bold text-neutral-400 hover:text-white transition-colors duration-200 relative group py-1 font-mono"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* WhatsApp CTA (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 active:translate-y-0"
              id="nav-cta-whatsapp"
            >
              <MessageSquare className="w-4 h-4 fill-white/10" />
              Falar no WhatsApp
              <ArrowUpRight className="w-4 h-4 text-blue-200" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-400 hover:text-white transition-colors"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-40 bg-neutral-950/95 backdrop-blur-xl lg:hidden flex flex-col px-6 py-8 border-b border-white/5"
          >
            <nav className="flex flex-col gap-5 mb-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-neutral-300 hover:text-white border-b border-neutral-900 pb-3"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl text-base font-bold text-white bg-blue-600 shadow-[0_0_25px_rgba(37,99,235,0.4)]"
              id="mobile-nav-cta-whatsapp"
            >
              <MessageSquare className="w-5 h-5 fill-white/10" />
              Falar no WhatsApp
              <ArrowUpRight className="w-5 h-5" />
            </a>

            <div className="mt-auto text-center">
              <p className="text-xs text-neutral-500 font-mono">
                {CONTACT_INFO.phone}
              </p>
              <p className="text-[10px] text-neutral-600 mt-1">
                Estratégia de Alta Conversão e Posicionamento Premium.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
