import { CONTACT_INFO } from "../data";
import { MessageSquare, ArrowRight, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center items-center overflow-hidden bg-neutral-950">
      {/* Premium Ambient Backgrounds */}
      <div className="absolute inset-0 bg-dot-pattern opacity-60 pointer-events-none" />
      
      {/* Glowing orbs representing Linear/Stripe aesthetics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16 w-full">
        {/* Copy Section */}
        <div className="flex-1 text-center lg:text-left">
          {/* Micro-badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-semibold mb-6 tracking-wider uppercase"
          >
            ESTRUTURAS COMERCIAIS DE ALTO PADRÃO
          </motion.div>

          {/* Primary Headline (AIDA / PAS) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-[72px] leading-[0.95] font-black tracking-tighter text-white mb-8"
          >
            Sua empresa no topo.{" "}
            <span className="text-neutral-500">
              Leads no seu WhatsApp todos os dias.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-neutral-400 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 font-light"
          >
            Nós desenhamos, escrevemos e desenvolvemos uma estrutura completa de posicionamento e conversão. Atraia clientes qualificados de forma autossustentável, <strong className="text-white font-semibold">sem depender de anúncios caros ou indicação.</strong>
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
          >
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_40px_rgba(37,99,235,0.3)] hover:-translate-y-0.5 active:translate-y-0"
              id="hero-cta-whatsapp"
            >
              <MessageSquare className="w-5 h-5 fill-white/10" />
              Falar no WhatsApp
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-900 border border-neutral-800 rounded-xl text-lg font-bold text-neutral-300 hover:text-white hover:bg-neutral-800 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              id="hero-cta-how-it-works"
            >
              Ver como funciona
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-white" />
            </a>
          </motion.div>

          {/* Social Proof trust micro-copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 pt-6 border-t border-white/5 max-w-lg mx-auto lg:mx-0 text-left"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span className="text-xs text-neutral-400">Zero Custos em Ad Spend</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span className="text-xs text-neutral-400">Design 100% Exclusivo</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span className="text-xs text-neutral-400">Foco em WhatsApp</span>
            </div>
          </motion.div>
        </div>

        {/* Real Conversion Funnel Diagram Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full max-w-md lg:max-w-none relative aspect-[4/3] lg:aspect-[1.1] rounded-xl border border-neutral-800 bg-neutral-900/60 backdrop-blur-xl p-4 overflow-hidden"
        >
          {/* Top chrome style control bar */}
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-800" />
              <span className="text-xs text-neutral-500 font-mono ml-2">funil_de_vendas_premium.pdf</span>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              Arquitetura de Conversão
            </span>
          </div>

          {/* Actual funnel image container */}
          <div className="w-full h-[calc(100%-40px)] relative overflow-hidden flex items-center justify-center bg-black/40 rounded-lg border border-neutral-800/50">
            <img 
              src="/src/assets/images/conversion_funnel_mockup_1783540325207.jpg" 
              alt="Arquitetura do Funil de Conversão" 
              className="w-full h-full object-contain p-2"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
