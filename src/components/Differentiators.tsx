import { DIFFERENTIALS, CONTACT_INFO } from "../data";
import { Check, X, Shield, Star, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function Differentiators() {
  return (
    <section id="differentiators" className="py-24 bg-black relative border-t border-neutral-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            POR QUE ESCOLHER EDUARDO FERREX?
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05]">
            Nós não fazemos apenas um site. Criamos sua máquina de vendas.
          </h2>
          <p className="text-neutral-400 text-lg font-light leading-relaxed">
            Diga adeus a entregas amadoras e agências focadas apenas em curtidas. Nós desenhamos processos comerciais robustos focados no faturamento do seu negócio.
          </p>
        </div>

        {/* Compare grid block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Comparative Column: Others vs Growth */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-neutral-900 border border-neutral-800 relative"
          >
            <div className="absolute top-4 right-4 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
              AGÊNCIAS TRADICIONAIS
            </div>
            <h3 className="font-display text-2xl font-black text-neutral-400 mb-8 uppercase tracking-tight">
              <span className="text-red-500/80 font-light">✗</span> O que as outras agências entregam
            </h3>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-3 h-3 text-red-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-300">Apenas arquivos e posts soltos</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed mt-1 font-light">Criam artes esteticamente legais no Instagram, mas que não despertam desejo e nem geram novos contatos no WhatsApp.</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-3 h-3 text-red-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-300">Sites lentos usando templates comuns</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed mt-1 font-light">Utilizam criadores de sites ultrapassados que geram páginas pesadas. Seus clientes desistem antes mesmo da página carregar.</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <X className="w-3 h-3 text-red-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-300">Dependência perpétua de investimentos caros</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed mt-1 font-light">No segundo em que você pausa os anúncios, seu fluxo de contatos é zerado instantaneamente. Você vira escravo de leilões cada vez mais caros.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Comparative Column: Our Growth System */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-zinc-950 border border-neutral-700 relative"
          >
            <div className="absolute top-4 right-4 text-[10px] font-mono text-blue-400 uppercase tracking-widest font-semibold">
              MÉTODO EXCLUSIVO
            </div>
            <h3 className="font-display text-2xl font-black text-white mb-8 uppercase tracking-tight">
              <span className="text-emerald-400 font-extrabold">✓</span> Nosso Sistema de Atração Ativo
            </h3>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Funis de conteúdo magnético qualificado</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-1 font-light">Todas as postagens e narrativas são escritas para quebrar objeções comerciais. O cliente chega sabendo o que quer, buscando fechar com você.</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Desenvolvimento limpo de velocidade extrema</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-1 font-light">Páginas modernas programadas manualmente. A velocidade de carregamento de quase 100% no Google garante conversões imbatíveis.</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-3 h-3 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Ativos digitais com crescimento cumulativo</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-1 font-light">Suas páginas e canais de atração de alta performance acumulam relevância no Google e redes sociais. Eles continuam atraindo novos clientes qualificados sem custos de anúncios para sempre.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Visual Showcase displaying the generated conversion mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 p-8 bg-neutral-900 border border-neutral-800 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-black border border-neutral-800 px-3 py-1.5 rounded uppercase">
              VISUALIZAÇÃO COMPLETA
            </span>
            <h3 className="font-display text-3xl font-black text-white mt-4 mb-6 uppercase tracking-tight">
              A arquitetura interna da sua máquina de conversão
            </h3>
            <p className="text-neutral-400 text-sm font-light leading-relaxed mb-6">
              Nós não criamos apenas páginas estáticas ou artes soltas. Desenhamos um ecossistema integrado que rastreia, segmenta e conduz os leads mais qualificados do mercado diretamente para o seu comercial, otimizando cada etapa do funil.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-black border border-neutral-800">
                <div className="text-2xl font-black text-white">99%</div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mt-1">Pontuação Mobile Speed</div>
              </div>
              <div className="p-4 bg-black border border-neutral-800">
                <div className="text-2xl font-black text-white">Zero</div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mt-1">Desperdício de Orçamento</div>
              </div>
            </div>
          </div>
          <div className="flex-1 relative w-full aspect-video border border-neutral-800 overflow-hidden group">
            <img 
              src="/src/assets/images/conversion_funnel_mockup_1783540325207.jpg" 
              alt="Arquitetura de Conversão Ativa"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            <span className="absolute bottom-4 left-4 text-[10px] font-mono text-neutral-400 uppercase tracking-widest bg-black px-2.5 py-1 border border-neutral-800">
              Mapeamento do Funil Ativo
            </span>
          </div>
        </motion.div>

        {/* Small details / cards highlighting differentials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIFFERENTIALS.map((diff, index) => (
            <motion.div
              key={diff.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-colors"
            >
              <h4 className="font-display font-bold text-white text-base mb-2">{diff.title}</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{diff.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Dynamic CTA */}
        <div className="mt-16 text-center">
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_25px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 active:translate-y-0"
            id="differentiators-cta-whatsapp"
          >
            <MessageSquare className="w-5 h-5 fill-white/10" />
            Migrar Para o Posicionamento Premium
          </a>
        </div>
      </div>
    </section>
  );
}
