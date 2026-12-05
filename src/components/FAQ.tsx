import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { EASE_OUT, fadeUp, fadeUpSoft, revealItem, stagger, VIEWPORT } from '../motion/presets';
import { faqs, type Faq } from '../faqs';

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: Faq;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `faq-panel-${index}`;

  return (
    <motion.div
      variants={fadeUpSoft}
      {...revealItem(Math.min(index, 4) * 0.06)}
      className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
        isOpen ? 'border-cafe-coral/40 shadow-card' : 'border-cafe-sand hover:border-cafe-navy/20'
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-lg font-semibold text-cafe-navy">{faq.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
            isOpen ? 'bg-cafe-coral text-white' : 'bg-cafe-cream-2 text-cafe-navy'
          }`}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>

      {/* A resposta fica sempre no HTML (fechada com altura zero): o Google lê as respostas e o
          schema do FAQ (src/faqs.ts) bate com o que está na página. */}
      <motion.div
        id={panelId}
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ height: { duration: 0.35, ease: EASE_OUT }, opacity: { duration: 0.25 } }}
        className="overflow-hidden"
        aria-hidden={!isOpen}
      >
        <div className="px-6 pb-6 pt-0">
          <p className="leading-relaxed text-cafe-ink">{faq.answer}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white py-20 lg:py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="mb-14 text-center lg:mb-16"
        >
          <motion.h2 variants={fadeUp} className="font-bold mb-4 text-4xl text-cafe-navy lg:text-5xl">
            Dúvidas Frequentes
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto max-w-2xl text-lg text-cafe-ink lg:text-xl">
            Encontre respostas para as perguntas mais comuns sobre nossos cursos e metodologia
          </motion.p>
        </motion.div>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
