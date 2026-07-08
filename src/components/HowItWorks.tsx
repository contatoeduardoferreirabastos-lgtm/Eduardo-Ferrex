import { FLOW_STEPS, CONTACT_INFO } from "../data";
import { ArrowDown, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-black relative overflow-hidden border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            DO ZERO AO TOPO
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Como funciona a construção do seu sistema de atração?
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Uma jornada estruturada em 6 fases cirúrgicas para mudar permanentemente o rumo comercial do seu negócio de forma sólida, rápida e sustentável.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px bg-neutral-800 -translate-x-1/2" />

          <div className="space-y-12 relative">
            {FLOW_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.name}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className={`flex flex-col md:flex-row items-center gap-8 relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                    <motion.div 
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`p-8 bg-neutral-900 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300 max-w-sm w-full group relative ${
                        isEven ? "md:text-left" : "md:text-right"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-4 justify-start">
                        <span className="w-8 h-8 bg-black border border-neutral-800 font-mono text-xs font-bold text-white flex items-center justify-center">
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                          {step.name}
                        </h3>
                      </div>
                      
                      <p className="text-sm text-neutral-400 leading-relaxed font-light">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Icon/Circle in the middle line */}
                  <div className="hidden md:flex w-10 h-10 rounded-full bg-black border border-neutral-800 items-center justify-center z-10 absolute left-1/2 -translate-x-1/2 group-hover:border-neutral-600 transition-colors duration-300">
                    <div className="w-3.5 h-3.5 rounded-full bg-blue-500 animate-pulse" />
                  </div>

                  {/* Spacer for layout */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Final step anchor & CTA */}
        <div className="mt-20 flex flex-col items-center">
          <div className="flex items-center justify-center p-3 rounded-full bg-neutral-900 border border-neutral-800 mb-8 animate-bounce">
            <ArrowDown className="w-5 h-5 text-neutral-400" />
          </div>
          <div className="p-8 bg-neutral-900 border border-neutral-800 max-w-2xl text-center">
            <h3 className="font-display text-2xl font-black text-white mb-3 uppercase tracking-tight">
              Pronto para colocar esse fluxo para rodar na sua empresa?
            </h3>
            <p className="text-neutral-400 text-sm font-light mb-6">
              Em menos de 30 dias você pode ter essa estrutura completa ativa, captando clientes que valorizam de verdade o seu trabalho todos os dias.
            </p>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.25)]"
              id="howitworks-cta-whatsapp"
            >
              <MessageSquare className="w-4 h-4 fill-white/10" />
              Solicitar Diagnóstico Gratuito
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
