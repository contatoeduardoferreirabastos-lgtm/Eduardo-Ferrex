import { CONTACT_INFO } from "../data";
import { MessageSquare, ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function FinalCTA() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="relative bg-black pt-24 pb-12 overflow-hidden border-t border-neutral-800">
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        {/* Micro-badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono font-bold text-neutral-400 mb-8 tracking-widest uppercase">
          <Zap className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          Aceleração Imediata
        </div>

        {/* Powerful final headline */}
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white mb-6 leading-[1.05] max-w-4xl mx-auto uppercase">
          Pronto para construir sua máquina de conversão e faturar sem depender de anúncios?
        </h2>

        {/* Brief description reducing last objections */}
        <p className="text-neutral-400 text-lg sm:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
          Chega de queimar dinheiro em anúncios ineficazes ou depender de indicações instáveis. Fale conosco hoje e tenha seu sistema premium focado em WhatsApp decolando nos próximos 30 dias.
        </p>

        {/* Large persuasive CTA Button */}
        <div className="flex flex-col items-center gap-4 mb-16">
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3.5 px-10 py-5 rounded-2xl text-lg font-extrabold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_40px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 active:translate-y-0 group"
            id="final-cta-btn"
          >
            <MessageSquare className="w-6 h-6 fill-white/10 group-hover:rotate-12 transition-transform duration-300" />
            Quero Falar no WhatsApp
            <ArrowUpRight className="w-5 h-5 text-blue-200" />
          </a>

          {/* Guarantee / trust line */}
          <div className="flex items-center gap-2 text-xs text-neutral-500 mt-2">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Diagnóstico estratégico 100% gratuito e confidencial.</span>
          </div>
        </div>

        {/* Footer separator */}
        <div className="w-full h-px bg-neutral-800 my-12" />

        {/* Footer Details */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-neutral-500 text-xs font-light">
          {/* Copyright details */}
          <div className="text-center md:text-left">
            <p className="font-bold text-white font-display text-sm uppercase tracking-wider mb-1">
              FERREX<span className="text-blue-500 font-extrabold">.</span> SYSTEM
            </p>
            <p>© {currentYear} Eduardo Ferrex. Todos os direitos reservados.</p>
          </div>

          {/* Official Contact Info & Links */}
          <div className="flex flex-col sm:flex-row items-center gap-6 font-mono text-neutral-400">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              Instagram <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600" />
            </a>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              WhatsApp <span className="text-xs text-blue-400">{CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
