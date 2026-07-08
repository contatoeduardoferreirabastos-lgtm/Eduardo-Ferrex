import { SOLUTION_STEPS, CONTACT_INFO } from "../data";
import { Sparkles, MessageSquare, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function SolutionFlow() {
  return (
    <section id="solution" className="py-24 bg-black relative overflow-hidden border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            NOSSA METODOLOGIA
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Nós construímos o seu Sistema de Crescimento completo e exclusivo
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Não vendemos tarefas isoladas. Nós conectamos todos os pontos fundamentais do posicionamento e conversão para criar uma máquina automática de captação de clientes de alto padrão.
          </p>
        </div>

        {/* Visual Flow / Steps layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
          {/* Connector line for desktop */}
          <div className="hidden lg:block absolute top-[110px] left-8 right-8 h-px bg-neutral-800 z-0" />

          {SOLUTION_STEPS.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative bg-neutral-900 border border-neutral-800 p-8 hover:border-blue-500/50 transition-all duration-300 group z-10 flex flex-col justify-between"
            >
              <div>
                {/* Number bullet */}
                <div className="w-12 h-12 bg-black border border-neutral-800 flex items-center justify-center font-mono text-xl font-bold text-white mb-6 group-hover:border-neutral-600 transition-all duration-300">
                  {step.phase}
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1 text-xs font-mono font-medium text-neutral-500 group-hover:text-white transition-colors duration-300">
                <span>Passo Concluído</span>
                <Sparkles className="w-3 h-3 text-blue-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action to speak on WA */}
        <div className="mt-20 text-center">
          <p className="text-neutral-500 text-xs font-mono mb-4 uppercase tracking-widest font-semibold">
            Sua empresa merece um posicionamento de alto padrão
          </p>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_25px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 active:translate-y-0"
            id="solution-cta-whatsapp"
          >
            <MessageSquare className="w-5 h-5 fill-white/10" />
            Entender Como Aplicar no Meu Negócio
            <ArrowRight className="w-4 h-4 text-blue-200" />
          </a>
        </div>
      </div>
    </section>
  );
}
