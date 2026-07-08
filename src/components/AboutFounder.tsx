import { motion } from "motion/react";
import { Instagram, ArrowUpRight, Award, ShieldCheck, Target, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "../data";

export default function AboutFounder() {
  return (
    <section id="sobre" className="py-24 bg-black border-t border-neutral-800 relative overflow-hidden">
      {/* Dynamic ambient lines */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-neutral-900/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Visual Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-sm"
            >
              {/* Decorative light border/glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600/20 to-neutral-800/40 opacity-70 blur-md pointer-events-none" />
              
              <div className="relative bg-neutral-900 border border-neutral-800 p-8 text-center flex flex-col items-center">
                
                {/* Visual Initials Badge representing high-end strategist */}
                <div className="relative mb-6">
                  <div className="w-28 h-28 bg-gradient-to-b from-neutral-800 to-black border border-neutral-700 flex items-center justify-center text-3xl font-black font-display text-white relative">
                    EF
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-black border border-neutral-800 px-3 py-1.5 mb-4">
                  ESTRATEGISTA CHEFE
                </span>
                
                <h3 className="font-display text-3xl font-black text-white uppercase tracking-tight mb-2">
                  {CONTACT_INFO.ownerName}
                </h3>
                
                <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider mb-6">
                  Posicionamento & Conversão Premium
                </p>

                {/* Instagram CTA Badge */}
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ y: 0 }}
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-black border border-neutral-800 text-xs font-mono font-bold uppercase tracking-widest text-white hover:bg-neutral-800 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-500" />
                  Siga {CONTACT_INFO.instagramUsername}
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </motion.a>

                {/* Floating Micro Meta-Data */}
                <div className="mt-8 pt-6 border-t border-neutral-800 w-full grid grid-cols-2 gap-4 text-left">
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 block uppercase">Foco de Atuação</span>
                    <span className="text-xs font-bold text-white mt-1 block">Alta Conversão</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 block uppercase">Projetos Ativos</span>
                    <span className="text-xs font-bold text-white mt-1 block">Private Client</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

          {/* Right Column - Presentation Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
                DIRETAMENTE DA LIDERANÇA
              </span>
              
              <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-6 leading-[1.05] uppercase">
                O arquiteto da sua nova máquina de conversão comercial.
              </h2>
              
              <p className="text-neutral-400 text-lg font-light leading-relaxed mb-8">
                Olá, eu sou o <strong className="text-white font-semibold">{CONTACT_INFO.ownerName}</strong>. Minha missão é livrar prestadores de serviços de alto padrão e clínicas premium da armadilha do amadorismo digital e do desperdício com anúncios ineficientes.
              </p>

              <div className="space-y-6">
                
                {/* Pillar 1 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-base uppercase tracking-tight">Estratégia Sem Desperdício</h4>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed mt-1">
                      Nada de "post fofinho" ou site pesado demorando para carregar. Cada pixel, palavra e elemento visual do seu sistema é rigorosamente planejado para transformar curiosos em clientes pagantes premium no seu WhatsApp.
                    </p>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-base uppercase tracking-tight">Posicionamento Estético Único</h4>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed mt-1">
                      Construímos uma presença visual de tamanho impacto e acabamento estético que o seu preço se tornará um detalhe irrelevante. Seus clientes vão te contratar pela exclusividade e autoridade técnica demonstrada.
                    </p>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center flex-shrink-0 mt-1">
                    <ShieldCheck className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-base uppercase tracking-tight">Compromisso Extremo de Entrega</h4>
                    <p className="text-sm text-neutral-400 font-light leading-relaxed mt-1">
                      Atuamos de forma artesanal e exclusiva com poucos parceiros simultâneos. Isso garante que a sua operação receba minha total atenção estratégica e um desenvolvimento sob medida de altíssimo padrão.
                    </p>
                  </div>
                </div>

              </div>

              {/* Special interactive badge */}
              <div className="mt-10 p-4 bg-neutral-900 border-l-2 border-blue-500 text-xs text-neutral-400 font-mono tracking-wide">
                <Sparkles className="w-4 h-4 text-blue-400 inline mr-2 animate-spin" />
                "Nós nos encontramos na nossa reunião de diagnóstico gratuito. Estarei pessoalmente apresentando a estrutura estratégica desenhada para o seu faturamento decolar."
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
