import { ChevronDown } from "lucide-react";

export type FAQItem = {
  question: string;
  answer: string;
};

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_50px_rgba(16,24,39,0.07)]">
      {items.map((item, index) => (
        <details
          key={item.question}
          className="group border-b border-slate-200 last:border-b-0"
          open={index === 0}
          data-analytics-goal="faq_open"
        >
          <summary className="focus-ring flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-left font-bold text-slate-950 transition-colors hover:bg-slate-50 sm:px-5 [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="px-4 pb-5 leading-7 text-slate-700 sm:px-5">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
