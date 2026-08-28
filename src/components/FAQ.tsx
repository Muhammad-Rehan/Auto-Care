"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/lib/faqs";
import Reveal from "./Reveal";

export default function FAQ({
  faqs,
  heading = "Frequently Asked Questions",
  description,
}: {
  faqs: Faq[];
  heading?: string;
  description?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-black/[0.06] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              FAQs
            </p>
            <h2
              id="faq-heading"
              className="mt-4 font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.15rem]"
            >
              {heading}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-muted">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>

        <div className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-accent"
                  >
                    <span className="font-display text-base font-semibold leading-snug sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        open
                          ? "rotate-45 border-accent bg-accent text-white"
                          : "border-black/15 text-ink"
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      key="panel"
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      initial={reduceMotion ? { height: "auto" } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { height: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm leading-relaxed text-muted sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
