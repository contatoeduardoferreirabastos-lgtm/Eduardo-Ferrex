import { BENEFITS, CONTACT_INFO } from "../data";
import { TrendingUp, Award, ShieldCheck, Zap, Users, Monitor, MessageSquare, Check } from "lucide-react";
import { motion } from "motion/react";

export default function Benefits() {
  // Map icons to each benefit dynamically to look unique
  const icons = [
    <Users className="w-6 h-6 text-blue-400" />,
    <Award className="w-6 h-6 text-indigo-400" />,
    <ShieldCheck className="w-6 h-6 text-blue-400" />,
    <TrendingUp className="w-6 h-6 text-emerald-400" />,
    <Zap className="w-6 h-6 text-amber-400" />,
    <Monitor className="w-6 h-6 text-blue-400" />
  ];

  return (
    <section id="benefits" className="py-24 bg-black border-t border-neutral-800 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            RESULTADOS REAIS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Quais são os benefícios de um Sistema de Atração Ativo?
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Ao contrário do tráfego pago tradicional que consome sua margem de lucro todos os dias, nosso método cria uma base robusta que se valoriza mês após mês.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 bg-neutral-900 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 bg-black border border-neutral-800 flex items-center justify-center mb-6 group-hover:border-neutral-600 transition-all duration-300">
                  {icons[index % icons.length]}
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-sm text-neutral-400 leading-relaxed font-light">
                  {benefit.description}
                </p>
              </div>

              {/* Checkmark indicator list */}
              <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center gap-2 text-xs text-neutral-500 group-hover:text-neutral-300 transition-colors">
                <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <span>Ativo permanente garantido</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic quote/highlight */}
        <div className="p-8 bg-neutral-900 border border-neutral-800 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6">
          <div className="w-12 h-12 bg-black border border-neutral-800 flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <p className="text-white text-base font-medium leading-relaxed font-display">
              "Para empresas locais e prestadores de serviços, o posicionamento estratégico de alto padrão é o único canal que gera margens de lucro acima de 50% de forma previsível."
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className="text-xs text-neutral-500 font-mono">CRO Specialist Tip</span>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 group"
                id="benefits-tip-cta"
              >
                Garantir Minha Vaga no Sistema
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
