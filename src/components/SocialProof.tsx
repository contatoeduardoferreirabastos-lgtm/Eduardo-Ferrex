import { useState } from "react";
import { CASE_STUDIES, TESTIMONIALS, CLIENT_LOGOS, CONTACT_INFO } from "../data";
import { Star, MessageSquare, ArrowRight, UserCheck, TrendingUp, Sparkles, Smartphone, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SocialProof() {
  const [beforeAfterSelected, setBeforeAfterSelected] = useState<"before" | "after">("after");

  return (
    <section id="results" className="py-24 bg-black border-t border-neutral-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            PROVA SOCIAL & RESULTADOS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Veja a transformação que geramos no mercado real
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Mais do que teorias ou curtidas vazias, nós geramos faturamento, escala e valor duradouro para nossos clientes parceiros de negócios.
          </p>
        </div>

        {/* 1. INTERACTIVE BEFORE/AFTER TOGGLE */}
        <div className="mb-24 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
              JORNADA DE TRANSFORMAÇÃO
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-6">
              O impacto visual e estratégico na sua operação
            </h3>
            
            {/* Toggle buttons */}
            <div className="inline-flex p-1 bg-neutral-900 border border-neutral-800">
              <button
                onClick={() => setBeforeAfterSelected("before")}
                className={`px-5 py-2.5 text-xs font-mono font-bold transition-all relative z-10 ${
                  beforeAfterSelected === "before"
                    ? "text-red-400 bg-black border border-neutral-800"
                    : "text-neutral-500 hover:text-white"
                }`}
                id="toggle-before-state"
              >
                ● CENÁRIO ANTES (Gargalos)
              </button>
              <button
                onClick={() => setBeforeAfterSelected("after")}
                className={`px-5 py-2.5 text-xs font-mono font-bold transition-all relative z-10 ml-2 ${
                  beforeAfterSelected === "after"
                    ? "text-emerald-400 bg-black border border-neutral-800 animate-pulse"
                    : "text-neutral-500 hover:text-white"
                }`}
                id="toggle-after-state"
              >
                ✦ SISTEMA DEPOIS (Crescimento)
              </button>
            </div>
          </div>

          {/* Render Active State with elegant transitions */}
          <AnimatePresence mode="wait">
            {beforeAfterSelected === "before" ? (
              <motion.div
                key="before-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-neutral-900 border border-red-500/20"
              >
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-red-400 font-bold bg-black border border-red-500/30 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Redes Sociais Amadoras
                    </span>
                    <h4 className="text-xl font-bold text-white font-display mt-4 mb-3">Conteúdo Estático & Vazio</h4>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed">
                      Postagens sem direcionamento ou linha editorial, focadas apenas em design fofinho ou hashtags genéricas. Atraem parentes e curiosos, mas nenhuma venda qualificada no WhatsApp.
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-neutral-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span>Curtidas vazias que não geram faturamento</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span>Leads de baixo nível discutindo preço</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-red-400 font-bold bg-black border border-red-500/30 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Website Obsoleto
                    </span>
                    <h4 className="text-xl font-bold text-white font-display mt-4 mb-3">Site Lento ou Inexistente</h4>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed">
                      Página pesada baseada em templates pré-prontos do WordPress que demora mais de 5 segundos para abrir no celular. Layout genérico que assusta clientes de alto poder aquisitivo.
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-neutral-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span>90% de evasão de visitantes antes da página carregar</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span>Mensagens frias no comercial sem conversão</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="after-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-neutral-900 border border-neutral-800"
              >
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold bg-black border border-emerald-500/30 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Redes Sociais Magnéticas
                    </span>
                    <h4 className="text-xl font-bold text-white font-display mt-4 mb-3">Conteúdo Qualificador Estratégico</h4>
                    <p className="text-sm text-neutral-300 font-light leading-relaxed">
                      Linhas editoriais direcionadas para o seu cliente ideal premium. Narrativas que educam e quebram objeções complexas, fazendo o lead iniciar contato totalmente convencido da contratação.
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-neutral-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Leads de alto valor financeiro chegando diariamente</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Aumento imediato do ticket médio cobrado</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold bg-black border border-emerald-500/30 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Website Premium Codificado à Mão
                    </span>
                    <h4 className="text-xl font-bold text-white font-display mt-4 mb-3">Landing Pages Ultra-rápidas</h4>
                    <p className="text-sm text-neutral-300 font-light leading-relaxed">
                      Página desenvolvida em código limpo, abrindo em menos de 1 segundo. Estética moderna e de altíssimo padrão que gera confiança cega imediata e conduz o olhar do lead para o WhatsApp.
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-neutral-800 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Design premium que justifica cobrar mais de R$ 10.000 por serviço</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Taxa de conversão em cliques no WhatsApp superior a 15%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 2. CASE STUDIES SECTION */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
              ESTUDOS DE CASO REAIS
            </span>
            <h3 className="font-display text-2xl font-bold text-white">
              Resultados mensuráveis de quem confiou no sistema
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((cs) => (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-8 bg-neutral-900 border border-neutral-800 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300"
              >
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase font-semibold">
                    {cs.category}
                  </span>
                  <h4 className="font-display text-xl font-bold text-white mt-3 mb-4 leading-snug">
                    {cs.title}
                  </h4>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6">
                    {cs.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-neutral-800 flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-bold text-white tracking-tight font-display block">
                      {cs.metric}
                    </span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-mono">
                      {cs.metricLabel}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-neutral-400 bg-black px-2.5 py-1 border border-neutral-800">
                    {cs.timeframe}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. TESTIMONIALS */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">
              QUEM CONFIOU RECOMENDA
            </span>
            <h3 className="font-display text-2xl font-bold text-white">
              O que dizem os tomadores de decisão parceiros
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="p-8 bg-neutral-900 border border-neutral-800 flex flex-col justify-between relative"
              >
                {/* Visual quote accent */}
                <span className="absolute top-4 right-6 text-6xl text-neutral-800 font-serif leading-none select-none">
                  “
                </span>

                <div className="relative z-10">
                  {/* Stars indicators */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed font-light mb-6">
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-neutral-800">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full border border-neutral-800 flex-shrink-0 object-cover"
                  />
                  <div>
                    <h5 className="text-sm font-semibold text-white">{t.name}</h5>
                    <span className="text-[10px] text-neutral-500 font-mono block mt-0.5 uppercase">
                      {t.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. CLIENT LOGO GRID */}
        <div className="pt-12 border-t border-neutral-800 text-center">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-8">
            EMPRESAS PARCEIRAS QUE CRESCEM CONOSCO
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 opacity-40 hover:opacity-60 transition-opacity duration-300">
            {CLIENT_LOGOS.map((logo) => (
              <span
                key={logo.name}
                className="text-lg font-bold font-display text-white tracking-widest hover:text-blue-400 transition-colors cursor-default select-none uppercase"
              >
                {logo.name.split(" ")[0]} <span className="text-blue-500">.</span>
              </span>
            ))}
          </div>
        </div>

        {/* Direct Section CTA */}
        <div className="mt-20 text-center">
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_25px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 active:translate-y-0"
            id="results-cta-whatsapp"
          >
            <MessageSquare className="w-5 h-5 fill-white/10" />
            Quero Ter Esses Resultados
          </a>
        </div>
      </div>
    </section>
  );
}
