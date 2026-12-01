"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "./icons";
import { faqItems as items } from "./faq-data";
import { Eyebrow, container } from "./ui";



export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={`${container} flex flex-col gap-10 pt-[88px] md:pt-[128px] lg:flex-row lg:gap-[39px]`}>
      <div className="flex shrink-0 flex-col gap-[13.6px] lg:w-[389px] lg:pt-[4.5px]">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="h2">Straight answers before you book</h2>
      </div>
      <div className="flex w-full flex-col gap-[10px] lg:w-[693px] lg:max-w-full">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div
              key={it.q}
              className="rounded-[16px] border border-[rgba(18,18,18,0.04)] bg-white transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_18px_22px_-12px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-[23px] py-[20px] text-left text-[17px] font-medium leading-[20px] text-ink"
              >
                {it.q}
                <span className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>{isOpen ? <MinusIcon size={20} /> : <PlusIcon size={20} />}</span>
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-[23px] pb-[23px] text-[16px] leading-[25.6px] text-body">{it.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
