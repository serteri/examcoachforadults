import Link from "next/link";
import type { PricingPlan } from "@/lib/pricing";

type PricingCardProps = {
  plan: PricingPlan;
};

export function PricingCard({ plan }: PricingCardProps) {
  return (
    <article className={`flex h-full flex-col rounded-lg border p-6 shadow-sm ${plan.highlighted ? "border-teal-500 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-950"}`}>
      <p className={`text-sm font-bold ${plan.highlighted ? "text-teal-200" : "text-teal-700"}`}>{plan.name}</p>
      <p className="mt-4 text-4xl font-black">{plan.price}</p>
      <p className={`mt-3 text-sm leading-6 ${plan.highlighted ? "text-slate-300" : "text-slate-600"}`}>{plan.description}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className={`flex gap-3 text-sm ${plan.highlighted ? "text-slate-200" : "text-slate-700"}`}>
            <span className="font-black text-teal-500">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href={plan.ctaHref}
        className={`mt-8 inline-flex justify-center rounded-lg px-5 py-3 text-sm font-bold transition ${
          plan.highlighted ? "bg-teal-300 text-slate-950 hover:bg-teal-200" : "bg-slate-950 text-white hover:bg-slate-800"
        }`}
      >
        {plan.ctaLabel}
      </Link>
    </article>
  );
}
