import { SERVICES } from "../data";
import { MessageSquare, ArrowUpRight, Sparkles, HelpCircle, LayoutGrid } from "lucide-react";
import { motion } from "motion/react";

export default function Services() {
  // Direct WhatsApp links with custom text depending on the service
  const getCustomWhatsAppLink = (serviceTitle: string) => {
    const baseText = `Olá! Vim pelo site e gostaria de saber mais informações e solicitar uma proposta para o serviço de: ${serviceTitle}.`;
    return `https://wa.me/5534998195551?text=${encodeURIComponent(baseText)}`;
  };

  return (
    <section id="services" className="py-24 bg-black relative overflow-hidden border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            NOSSOS SERVIÇOS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Tudo o que sua empresa precisa para atrair clientes diariamente
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Desenvolvemos a estratégia completa e executamos cada etapa técnica com perfeição cirúrgica para que você se preocupe apenas em fechar novos contratos.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 bg-neutral-900 border border-neutral-800 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header with index bullet */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-neutral-500 group-hover:text-white transition-colors">
                    [ SERVICE_0{index + 1} ]
                  </span>
                  <div className="w-6 h-6 bg-black border border-neutral-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Individual CTA button */}
              <div className="mt-8 pt-6 border-t border-neutral-800">
                <a
                  href={getCustomWhatsAppLink(service.title)}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-black border border-neutral-800 text-xs font-mono font-bold uppercase tracking-widest text-neutral-300 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-200"
                  id={`service-cta-whatsapp-${index}`}
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white/5" />
                  CONTRATAR VIA WHATSAPP
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global bottom Call To Action */}
        <div className="mt-20 p-8 bg-neutral-900 border border-neutral-800 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-xl font-black text-white font-display mb-2 uppercase tracking-tight">
              Não sabe qual serviço escolher para o seu cenário atual?
            </h4>
            <p className="text-sm text-neutral-400 font-light">
              Fale com o nosso estrategista-chefe. Nós faremos uma análise gratuita e indicaremos o melhor plano estratégico para sua empresa acelerar.
            </p>
          </div>

          <a
            href={getCustomWhatsAppLink("Diagnóstico Geral do Negócio")}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.25)] whitespace-nowrap"
            id="services-global-cta"
          >
            Falar com Estrategista
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
