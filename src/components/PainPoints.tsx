import { PAIN_POINTS, CONTACT_INFO } from "../data";
import { AlertTriangle, ArrowRight, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function PainPoints() {
  return (
    <section id="pain" className="py-24 bg-black border-t border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            OS GARGALOS INVISÍVEIS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Sua empresa presta um serviço excelente, mas enfrenta estes problemas?
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Muitas empresas de prestação de serviços e clínicas ficam presas em um ciclo de estagnação digital porque cometem erros cruciais de atração e posicionamento.
          </p>
        </div>

        {/* Pain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PAIN_POINTS.map((pain, index) => (
            <motion.div
              key={pain.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 bg-neutral-900 border border-neutral-800 hover:border-red-500/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Warning header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono tracking-widest font-bold text-neutral-400 bg-black border border-neutral-800 px-2.5 py-0.5 rounded">
                    {pain.impact.toUpperCase()}
                  </span>
                  <AlertTriangle className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {pain.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {pain.description}
                </p>
              </div>

              {/* Decorative line */}
              <div className="w-full h-px bg-neutral-800 group-hover:bg-neutral-700 mt-6" />
            </motion.div>
          ))}
        </div>

        {/* PAS Conclusion & CTA */}
        <div className="mt-16 p-8 bg-neutral-900 border border-neutral-800 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="text-center md:text-left flex-1">
            <h4 className="text-xl font-black text-white mb-2 font-display tracking-tight uppercase">
              Até quando você vai deixar seu concorrente crescer mais rápido?
            </h4>
            <p className="text-sm text-neutral-400 font-light max-w-xl">
              Cada dia sem uma estrutura profissional e posicionada significa dezenas de leads qualificados clicando no site do seu concorrente. É hora de estancar essa perda.
            </p>
          </div>

          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.25)] whitespace-nowrap"
            id="pain-cta-whatsapp"
          >
            <MessageSquare className="w-4 h-4 fill-white/10" />
            Quero Mudar Esse Cenário
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
