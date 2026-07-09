import { useState } from "react";
import { faq } from "../data/content";
import { Reveal } from "./Reveal";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white pt-10 pb-20 md:pt-14 md:pb-28">
      <div className="mx-auto max-w-4xl px-6 md:px-10 lg:px-16">
        <Reveal as="div" className="mx-auto max-w-2xl text-center">
          <p className="font-eyebrow text-base tracking-[0.08em] text-brand-gold md:text-lg">
            {faq.eyebrow.toUpperCase()}
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-brand-black sm:text-4xl md:text-5xl">
            {faq.heading}
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-brand-black/10">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <div key={item.question} className="py-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-start justify-between gap-6 text-left"
                  >
                    <span className="text-base font-black leading-snug text-brand-black sm:text-lg">
                      {index + 1}. {item.question}
                    </span>
                    <span
                      className={`mt-0.5 shrink-0 text-xl font-black text-brand-gold transition-transform duration-300 ease-brand ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-brand ${
                    isOpen ? "grid-rows-[minmax(0,1fr)] mt-4" : "grid-rows-[minmax(0,0fr)]"
                  }`}
                >
                  <p className="min-h-0 text-[15px] leading-relaxed text-brand-black/70">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
