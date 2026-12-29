"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

import { FaqAnswerPanel, FaqQuestion } from "@/components/FaqAccordionParts";
import { PhoneLinkedText } from "@/components/PhoneLinkedText";
import { faqItemIds } from "@/lib/faqAccordion";

export function GuideFaqItems({
  id: articleId,
  items,
}: {
  id?: string;
  items: { answer: string; question: string }[];
}) {
  const id = useId();
  const [open, setOpen] = useState(() => items.map((_, index) => index === 0));

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = open[index] ?? false;
        const ids = faqItemIds(id, index);

        return (
          <div className="border-t border-(--nw-line)" key={item.question}>
            <FaqQuestion
              className="flex w-full cursor-pointer items-center justify-between gap-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--nw-accent)"
              ids={ids}
              isOpen={isOpen}
              onToggle={() =>
                setOpen((current) =>
                  current.map((value, itemIndex) =>
                    itemIndex === index ? !value : value,
                  ),
                )
              }
            >
              <span className="text-[16.5px] leading-[1.4] font-semibold text-(--nw-ink)">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={`size-[18px] shrink-0 text-(--nw-muted) transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                strokeWidth={1.75}
              />
            </FaqQuestion>
            <FaqAnswerPanel ids={ids} isOpen={isOpen}>
              <p className="pr-6 pb-5 text-[16.5px] leading-[1.7] text-[#2a332d] lg:text-[18px] lg:leading-[1.72] dark:text-(--nw-soft)">
                <PhoneLinkedText>{item.answer}</PhoneLinkedText>
              </p>
            </FaqAnswerPanel>
          </div>
        );
      })}
    </div>
  );
}
