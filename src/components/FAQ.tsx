import { useState } from "react";
import { FAQS, CONTACT_INFO } from "../data";
import { ChevronDown, ChevronUp, MessageSquare, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-black border-t border-neutral-800 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
            DÚVIDAS FREQUENTES (FAQ)
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tighter text-white mt-4 mb-4 leading-[1.05]">
            Ainda com dúvidas? Nós respondemos.
          </h2>
          <p className="text-neutral-400 text-base font-light">
            Entenda detalhadamente como nosso sistema de atração e conversão funciona e por que ele é ideal para sua empresa.
          </p>
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-4 mb-16">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-neutral-900 border border-neutral-800 overflow-hidden transition-all duration-300 hover:border-neutral-700"
              >
                {/* Accordion Trigger Button */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-display font-bold text-white hover:text-blue-400 transition-colors focus:outline-none uppercase tracking-tight text-base sm:text-lg"
                  id={`faq-btn-${index}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono text-neutral-500 font-bold">0{index + 1}</span>
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 bg-black border border-neutral-800 flex items-center justify-center text-neutral-400">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Accordion Body with smooth AnimatePresence transition */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-sm text-neutral-400 leading-relaxed border-t border-neutral-800 font-light font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* FAQ Support Box */}
        <div className="p-8 bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 bg-black border border-neutral-800 flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base uppercase tracking-tight font-display">Sua dúvida não está listada acima?</h4>
              <p className="text-xs text-neutral-400 font-light mt-0.5">Fale diretamente com nossa equipe técnica de conversão e tire suas dúvidas em tempo real.</p>
            </div>
          </div>

          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-widest text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.25)] whitespace-nowrap"
            id="faq-direct-cta"
          >
            <MessageSquare className="w-4 h-4 fill-white/10" />
            Tire Dúvidas no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
