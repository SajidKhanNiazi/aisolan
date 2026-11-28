"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface HairSalonFaqItem {
  id: string;
  question: string;
  answer: string;
}

interface HairSalonFaqAccordionProps {
  items: HairSalonFaqItem[];
}

export function HairSalonFaqAccordion({ items }: HairSalonFaqAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id || ""]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-[#2457D6]/15 bg-white hover:border-[#2457D6]/35 transition-colors shadow-2xs overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${item.id}`}
              className="flex w-full items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2457D6] cursor-pointer min-h-[44px]"
            >
              <h3 className="text-base sm:text-lg font-semibold text-[#102344] pr-4">
                {item.question}
              </h3>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 motion-reduce:transition-none ${
                  isOpen
                    ? "rotate-180 bg-[#DCEAFF] text-[#2457D6] border-[#2457D6]/30"
                    : "bg-[#F4F8FF] text-slate-600 border-slate-200"
                }`}
                aria-hidden="true"
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <div
              id={`faq-answer-${item.id}`}
              className={`px-5 pb-5 sm:px-6 sm:pb-6 pt-3 text-base text-slate-700 leading-relaxed border-t border-slate-100 ${
                isOpen ? "block" : "hidden"
              }`}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

